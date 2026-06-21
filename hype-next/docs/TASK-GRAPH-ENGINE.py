#!/usr/bin/env python3
"""
HYPE Implementation Task Graph Engine
Builds a file dependency graph and maps atomic tasks to file nodes/edges.
Used by the parallel swarm agents for phase execution tracking.

Usage:
    python TASK-GRAPH-ENGINE.py build     # Build dependency graph from imports
    python TASK-GRAPH-ENGINE.py tasks     # Generate atomic task graph JSON
    python TASK-GRAPH-ENGINE.py dashboard # Generate live tracking HTML
    python TASK-GRAPH-ENGINE.py status    # Show current implementation status
"""

import json
import os
import re
import sys
from pathlib import Path
from collections import defaultdict
from datetime import datetime

PROJECT_ROOT = Path(__file__).parent.parent
SRC_DIR = PROJECT_ROOT / "src"
DOCS_DIR = PROJECT_ROOT / "docs"
OUTPUT_DIR = DOCS_DIR / "swarm-output"

# ─── File Dependency Graph Builder ───────────────────────────────────────────

class FileDependencyGraph:
    """Builds a directed graph of file imports in the HYPE codebase."""

    def __init__(self):
        self.nodes = {}       # file_path -> {type, size, imports_count}
        self.edges = []       # (source, target, type)
        self.reverse_deps = defaultdict(list)  # target -> [sources that import it]
        self.forward_deps = defaultdict(list)  # source -> [targets it imports]

    def build(self):
        """Parse all imports and build the graph."""
        for root, dirs, files in os.walk(SRC_DIR):
            # Skip node_modules, .next, etc.
            dirs[:] = [d for d in dirs if d not in ('node_modules', '.next', '__pycache__')]
            for f in files:
                if not f.endswith(('.tsx', '.ts', '.css')):
                    continue
                filepath = Path(root) / f
                rel = filepath.relative_to(PROJECT_ROOT)
                rel_str = str(rel)

                size = filepath.stat().st_size
                self.nodes[rel_str] = {
                    "type": self._classify_file(rel_str),
                    "size": size,
                    "path": rel_str,
                }

                if f.endswith(('.tsx', '.ts')):
                    content = filepath.read_text(encoding='utf-8', errors='replace')
                    imports = self._parse_imports(content)
                    for imp in imports:
                        target = self._resolve_import(imp, rel_str)
                        if target and target in self.nodes:
                            self.edges.append((rel_str, target, "imports"))
                            self.reverse_deps[target].append(rel_str)
                            self.forward_deps[rel_str].append(target)

        # Compute metrics
        for node_path in self.nodes:
            self.nodes[node_path]["imports_count"] = len(self.forward_deps.get(node_path, []))
            self.nodes[node_path]["imported_by_count"] = len(self.reverse_deps.get(node_path, []))
            self.nodes[node_path]["impact_score"] = len(self.reverse_deps.get(node_path, []))

        return self

    def _classify_file(self, path: str) -> str:
        if "/app/" in path and path.endswith("/page.tsx"):
            return "page"
        elif "/components/" in path:
            if "/ui/" in path:
                return "ui-component"
            elif "/layout/" in path:
                return "layout"
            elif "/shared/" in path:
                return "shared-component"
            elif "/motion/" in path:
                return "motion-component"
            elif "/home/" in path:
                return "home-component"
            elif "/auction/" in path:
                return "auction-component"
            elif "/shop/" in path:
                return "shop-component"
            elif "/account/" in path:
                return "account-component"
            elif "/dashboard/" in path:
                return "dashboard-component"
            elif "/auth/" in path:
                return "auth-component"
            else:
                return "component"
        elif "/lib/" in path:
            return "lib"
        elif path.endswith("layout.tsx"):
            return "layout"
        elif path.endswith("error.tsx") or path.endswith("not-found.tsx"):
            return "error-boundary"
        elif "/globals.css" in path:
            return "stylesheet"
        else:
            return "other"

    def _parse_imports(self, content: str) -> list[str]:
        """Extract @/ imports from TypeScript content."""
        pattern = r"""from\s+['"]@/([^'"]+)['"]"""
        return re.findall(pattern, content)

    def _resolve_import(self, imp: str, source: str) -> str | None:
        """Resolve an @/ import to a file path."""
        base = f"src/{imp}"
        candidates = [
            f"{base}.ts", f"{base}.tsx",
            f"{base}/index.ts", f"{base}/index.tsx",
            base,
        ]
        for c in candidates:
            if c in self.nodes:
                return c
        return None

    def get_affected_files(self, file_path: str) -> set[str]:
        """Get all files that would be affected by changes to this file (reverse deps recursively)."""
        affected = set()
        queue = [file_path]
        while queue:
            current = queue.pop(0)
            for dep in self.reverse_deps.get(current, []):
                if dep not in affected:
                    affected.add(dep)
                    queue.append(dep)
        return affected

    def get_dependencies(self, file_path: str) -> set[str]:
        """Get all files this file depends on (forward deps recursively)."""
        deps = set()
        queue = [file_path]
        while queue:
            current = queue.pop(0)
            for dep in self.forward_deps.get(current, []):
                if dep not in deps:
                    deps.add(dep)
                    queue.append(dep)
        return deps

    def get_god_files(self) -> list[tuple[str, int]]:
        """Files imported by the most other files (high-impact)."""
        return sorted(
            [(f, len(self.reverse_deps.get(f, []))) for f in self.nodes],
            key=lambda x: x[1], reverse=True
        )[:20]

    def to_dict(self) -> dict:
        return {
            "nodes": self.nodes,
            "edges": [{"source": s, "target": t, "type": ty} for s, t, ty in self.edges],
            "god_files": [{"file": f, "impact": c} for f, c in self.get_god_files()],
            "stats": {
                "total_files": len(self.nodes),
                "total_edges": len(self.edges),
                "pages": sum(1 for n in self.nodes.values() if n["type"] == "page"),
                "components": sum(1 for n in self.nodes.values() if "component" in n["type"]),
                "libs": sum(1 for n in self.nodes.values() if n["type"] == "lib"),
            }
        }


# ─── Atomic Task Graph ───────────────────────────────────────────────────────

def generate_atomic_task_graph(graph: FileDependencyGraph) -> dict:
    """Break all 4 phases into atomic tasks with file node/edge mapping."""

    task_graph = {
        "meta": {
            "generated": datetime.now().isoformat(),
            "total_files": len(graph.nodes),
            "total_edges": len(graph.edges),
            "phases": 4,
        },
        "phases": []
    }

    # ─── PHASE 0: Quick Wins ─────────────────────────────────────────────
    phase0 = {
        "id": "phase-0",
        "name": "Quick Wins — Existing Audit Debt",
        "priority": "P0",
        "est_hours": 1.5,
        "tasks": [
            {
                "id": "P0.1",
                "name": "Add empty state icons to account pages",
                "type": "addition",
                "risk": "none",
                "est_min": 15,
                "status": "pending",
                "nodes": {
                    "modify": ["src/app/account/wishlist/page.tsx", "src/app/account/bids/page.tsx", "src/app/account/orders/page.tsx"],
                    "depends_on": ["src/components/account/account-shell.tsx", "src/lib/motion.ts", "src/lib/utils.ts"],
                    "affected": list(graph.get_affected_files("src/app/account/wishlist/page.tsx")),
                },
                "edges": [
                    {"from": "src/app/account/wishlist/page.tsx", "to": "Heart icon (lucide-react)", "action": "add import"},
                    {"from": "src/app/account/bids/page.tsx", "to": "Gavel icon (lucide-react)", "action": "add import"},
                    {"from": "src/app/account/orders/page.tsx", "to": "Package icon (lucide-react)", "action": "add import"},
                ],
                "implementation": "Add lucide-react icon import to each empty state. Place icon above existing empty text. Use text-ink-dim for icon color.",
                "validation": "grep for Heart/Gavel/Package imports in each file. Verify icon renders above empty text.",
                "anti_hallucination": {
                    "verify_imports": "lucide-react already imported in project (package.json)",
                    "verify_pattern": "Follow existing empty state pattern from src/app/account/wishlist/page.tsx",
                    "no_new_deps": True,
                    "file_exists_check": True,
                }
            },
            {
                "id": "P0.2",
                "name": "Add icon decorations to auth pages",
                "type": "addition",
                "risk": "none",
                "est_min": 10,
                "status": "pending",
                "nodes": {
                    "modify": ["src/app/login/page.tsx", "src/app/signup/page.tsx", "src/app/forgot-password/page.tsx"],
                    "depends_on": ["src/lib/motion.ts"],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/app/login/page.tsx", "to": "Lock icon", "action": "add to form header"},
                    {"from": "src/app/signup/page.tsx", "to": "Sparkles icon as divider", "action": "add between form sections"},
                    {"from": "src/app/forgot-password/page.tsx", "to": "KeyRound icon", "action": "add to form header"},
                ],
                "implementation": "Import icons from lucide-react. Add 16-20px icon above form title. Use text-gold color.",
                "validation": "Visual check each auth page. Icons should be subtle, not dominant.",
                "anti_hallucination": {
                    "verify_imports": "lucide-react already in project",
                    "verify_existing_pattern": "Check src/app/about/page.tsx for icon usage pattern",
                    "no_new_deps": True,
                }
            },
            {
                "id": "P0.3",
                "name": "Add provenance thumbnail row to PDP",
                "type": "addition",
                "risk": "none",
                "est_min": 20,
                "status": "pending",
                "nodes": {
                    "modify": ["src/components/auction/auction-detail.tsx"],
                    "depends_on": ["src/lib/utils.ts", "src/lib/motion.ts"],
                    "affected": list(graph.get_affected_files("src/components/auction/auction-detail.tsx")),
                },
                "edges": [
                    {"from": "src/components/auction/auction-detail.tsx", "to": "Provenance section", "action": "add thumbnail row inside"},
                ],
                "implementation": "Inside provenance section, add 3 x 80x80 rounded squares with placeholder images and captions. Use cream-3 bg, line/60 border.",
                "validation": "Provenance section should show 3 thumbnails in a row on desktop, scrollable on mobile.",
                "anti_hallucination": {
                    "verify_section_exists": "grep 'Provenance' in auction-detail.tsx",
                    "no_new_deps": True,
                    "use_existing_tokens": "cream-3, line/60, ink-muted",
                }
            },
            {
                "id": "P0.4",
                "name": "Add microcopy improvements across site",
                "type": "text-change",
                "risk": "none",
                "est_min": 30,
                "status": "pending",
                "nodes": {
                    "modify": [
                        "src/components/home/stats-bar.tsx",
                        "src/components/home/market-moves.tsx",
                        "src/components/auction/auction-detail.tsx",
                        "src/components/home/hero.tsx",
                    ],
                    "depends_on": [],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/components/home/stats-bar.tsx", "to": "Add 'Updated in real-time' subline", "action": "text addition"},
                    {"from": "src/components/home/market-moves.tsx", "to": "Add Radio icon before ticker", "action": "icon addition"},
                    {"from": "src/components/auction/auction-detail.tsx", "to": "Add bid input helper text", "action": "text addition"},
                    {"from": "src/components/home/hero.tsx", "to": "Refine eyebrow copy", "action": "text replacement"},
                ],
                "implementation": "Add 1-2 line microcopy additions per component. Use text-ink-dim, text-[10px] or text-[11px].",
                "validation": "Each microcopy addition should be < 20 words and use existing color tokens.",
                "anti_hallucination": {
                    "verify_tokens": "Use only ink-dim, cream-2, gold tokens",
                    "no_layout_changes": True,
                    "text_only": True,
                }
            },
        ]
    }

    # ─── PHASE 1: Foundation ─────────────────────────────────────────────
    phase1 = {
        "id": "phase-1",
        "name": "Foundation — Critical Gaps + Audit Fixes",
        "priority": "P0",
        "est_hours": 12,
        "sprints": ["1.1 Design Integrity", "1.2 Header & Nav", "1.3 Product Detail", "1.4 Auth & Trust", "1.5 Search"],
        "tasks": [
            # Sprint 1.1 — Design System Integrity
            {
                "id": "P1.1.1",
                "name": "Kill pure black/white in checkout + error pages",
                "type": "class-swap",
                "risk": "none",
                "est_min": 15,
                "status": "pending",
                "nodes": {
                    "modify": ["src/app/error.tsx", "src/app/checkout/page.tsx"],
                    "depends_on": ["src/app/globals.css"],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/app/error.tsx:27", "to": "bg-black → bg-ink", "action": "class swap"},
                    {"from": "src/app/error.tsx:33", "to": "text-white → text-cream-2", "action": "class swap"},
                    {"from": "src/app/checkout/page.tsx:122", "to": "bg-white → bg-cream-2", "action": "class swap"},
                    {"from": "src/app/checkout/page.tsx:132", "to": "text-white → text-cream-2", "action": "class swap"},
                    {"from": "src/app/checkout/page.tsx:151", "to": "bg-white → bg-cream-2", "action": "class swap"},
                    {"from": "src/app/checkout/page.tsx:195", "to": "text-white → text-cream-2", "action": "class swap"},
                ],
                "implementation": "Find all bg-black/bg-white/text-black/text-white in error.tsx and checkout/page.tsx. Swap to brand tokens. Exception: bg-white on bg-ink overlays is intentional.",
                "validation": "grep -c 'bg-black\\|bg-white\\|text-black\\|text-white' should decrease. Visual check checkout flow.",
                "anti_hallucination": {
                    "verify_tokens_exist": "grep -- '--ink\\|--cream-2' src/app/globals.css",
                    "no_new_files": True,
                    "class_swap_only": True,
                }
            },
            {
                "id": "P1.1.2",
                "name": "Remove side-stripe border on privacy page",
                "type": "class-swap",
                "risk": "none",
                "est_min": 5,
                "status": "pending",
                "nodes": {
                    "modify": ["src/app/privacy/page.tsx"],
                    "depends_on": [],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/app/privacy/page.tsx:62", "to": "border-l-4 border-green-600 → border border-line/60", "action": "class swap"},
                ],
                "implementation": "Replace border-l-4 border-green-600 bg-green-50 with border border-line/60 bg-cream-3/60. Add ShieldCheck icon from lucide-react.",
                "validation": "Visual check privacy page. Should have full hairline border, not left stripe.",
                "anti_hallucination": {
                    "anti_slop_rule": "Open Design Craft Sin #5: no colored left-border accent cards",
                    "verify_pattern": "Match MarketMoves.tsx:9 pattern (border-line/60 + cream bg)",
                }
            },
            {
                "id": "P1.1.3",
                "name": "Kill Tailwind default gradients across all pages",
                "type": "class-swap",
                "risk": "low",
                "est_min": 60,
                "status": "pending",
                "nodes": {
                    "modify": [
                        "src/app/cart/page.tsx",
                        "src/app/account/wishlist/page.tsx",
                        "src/app/account/bids/page.tsx",
                        "src/app/account/orders/[id]/page.tsx",
                        "src/app/account/orders/page.tsx",
                        "src/app/account/profile/page.tsx",
                        "src/app/order/[id]/page.tsx",
                        "src/app/dashboard/analytics/page.tsx",
                        "src/app/dashboard/settings/page.tsx",
                        "src/app/dashboard/listings/page.tsx",
                        "src/app/dashboard/listings/new/photos/page.tsx",
                        "src/app/checkout/page.tsx",
                    ],
                    "depends_on": ["src/app/globals.css"],
                    "affected": [],
                },
                "edges": [
                    {"from": "each file", "to": "from-stone-X to-stone-Y → bg-cream-3", "action": "class swap"},
                    {"from": "each file", "to": "from-ink to-zinc-800 → bg-ink", "action": "class swap"},
                ],
                "implementation": "Replace all bg-gradient-to-br from-stone/amber/orange/rose/indigo with flat brand colors. Product placeholders → bg-cream-3. Avatars → bg-champagne with brand initial. Highlights → bg-gold/10.",
                "validation": "grep -rEn 'from-(stone|amber|orange|rose|indigo|blue|purple)' src/ should be 0.",
                "anti_hallucination": {
                    "anti_slop_rule": "Open Design Craft Sin #2: no two-stop trust gradients",
                    "verify_grep": "grep command must return 0 after fix",
                    "brand_colors_only": "cream-3, gold/10, champagne, ink, sand",
                }
            },
            {
                "id": "P1.1.4",
                "name": "Break identical card grid in checkout payment options",
                "type": "restructure",
                "risk": "low",
                "est_min": 30,
                "status": "pending",
                "nodes": {
                    "modify": ["src/app/checkout/page.tsx"],
                    "depends_on": ["src/components/home/market-moves.tsx"],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/app/checkout/page.tsx:132-200", "to": "MarketMoves pattern (hairline rows)", "action": "replace component pattern"},
                ],
                "implementation": "Replace 3-4 identical payment tiles with MarketMoves-style horizontal text rows with hairline dividers. Or single expanded panel + collapsed rows.",
                "validation": "Payment options should not look like identical boxes. Should have varying content density.",
                "anti_hallucination": {
                    "anti_slop_rule": "Identical card grids are AI-slop tell",
                    "verify_pattern": "Reference MarketMoves.tsx for hairline row pattern",
                    "no_new_components": "Reuse existing patterns",
                }
            },
            # Sprint 1.2 — Header & Navigation
            {
                "id": "P1.2.1",
                "name": "Add Cart + Wishlist icons to header with count badges",
                "type": "new-component",
                "risk": "low",
                "est_min": 20,
                "status": "pending",
                "nodes": {
                    "create": [],
                    "modify": ["src/components/layout/site-header.tsx"],
                    "depends_on": ["src/lib/utils.ts", "lucide-react"],
                    "affected": list(graph.get_affected_files("src/components/layout/site-header.tsx")),
                },
                "edges": [
                    {"from": "src/components/layout/site-header.tsx", "to": "ShoppingCart icon", "action": "add import + element"},
                    {"from": "src/components/layout/site-header.tsx", "to": "Heart icon", "action": "add import + element"},
                    {"from": "src/components/layout/site-header.tsx", "to": "Cart count badge", "action": "add conditional badge"},
                    {"from": "src/components/layout/site-header.tsx", "to": "Wishlist count badge", "action": "add conditional badge"},
                ],
                "implementation": "Add ShoppingCart and Heart links after SearchTrigger in header actions. Each is h-9 w-9 rounded-full with hover state. Badges use bg-hype-red (cart) and bg-gold (wishlist). Need cart/wishlist state from localStorage or API.",
                "validation": "Header should show search, cart, wishlist, profile icons in that order. Badges show only when count > 0.",
                "anti_hallucination": {
                    "verify_header_structure": "Read site-header.tsx first to find SearchTrigger position",
                    "use_existing_tokens": "hype-red, gold, cream-2/70",
                    "state_source": "localStorage for now, API later",
                }
            },
            {
                "id": "P1.2.2",
                "name": "Build mega-menu for categories navigation",
                "type": "new-component",
                "risk": "medium",
                "est_min": 90,
                "status": "pending",
                "nodes": {
                    "create": ["src/components/layout/mega-menu.tsx"],
                    "modify": ["src/components/layout/site-header.tsx"],
                    "depends_on": ["src/lib/mock-data.ts", "lucide-react", "framer-motion"],
                    "affected": list(graph.get_affected_files("src/components/layout/site-header.tsx")),
                },
                "edges": [
                    {"from": "src/components/layout/site-header.tsx", "to": "src/components/layout/mega-menu.tsx", "action": "import + render on hover"},
                    {"from": "src/components/layout/mega-menu.tsx", "to": "Categories data", "action": "fetch from mock-data"},
                    {"from": "src/components/layout/mega-menu.tsx", "to": "Top brands data", "action": "static list"},
                    {"from": "src/components/layout/mega-menu.tsx", "to": "Featured lot image", "action": "fetch from mock-data"},
                ],
                "implementation": "Create MegaMenu component with 4-column grid: categories (with icons), top brands (2-col grid), quick links (price ranges, live now), featured lot image. Trigger on hover of Shop/Live Auctions nav link. Use framer-motion for enter/exit animation.",
                "validation": "Hover on Shop nav → mega-menu appears. 4 columns with different content density. Closes on mouse leave.",
                "anti_hallucination": {
                    "verify_nav_structure": "Read site-header.tsx to find nav link positions",
                    "data_source": "src/lib/mock-data.ts for categories and featured lot",
                    "motion_constraint": "duration-200 ease-out only, no bouncy springs",
                }
            },
            {
                "id": "P1.2.3",
                "name": "Wire breadcrumb component into product/account pages",
                "type": "integration",
                "risk": "low",
                "est_min": 30,
                "status": "pending",
                "nodes": {
                    "modify": [
                        "src/components/layout/breadcrumb.tsx",
                        "src/app/live-auctions/[slug]/page.tsx",
                        "src/app/shop/page.tsx",
                        "src/app/account/orders/page.tsx",
                        "src/app/account/wishlist/page.tsx",
                        "src/app/account/bids/page.tsx",
                    ],
                    "depends_on": [],
                    "affected": [],
                },
                "edges": [
                    {"from": "each page", "to": "src/components/layout/breadcrumb.tsx", "action": "import + render"},
                ],
                "implementation": "Breadcrumb component already exists. Import and render at top of each page. Items array based on URL path. Use URL search params for category/brand breadcrumbs on shop page.",
                "validation": "Each page shows breadcrumb trail. Links work. Breadcrumb updates with URL params.",
                "anti_hallucination": {
                    "verify_component_exists": "Read breadcrumb.tsx to confirm structure",
                    "no_new_component": "Reuse existing breadcrumb",
                }
            },
            # Sprint 1.3 — Product Detail Page
            {
                "id": "P1.3.1",
                "name": "Build image gallery with zoom functionality",
                "type": "new-component",
                "risk": "low",
                "est_min": 60,
                "status": "pending",
                "nodes": {
                    "create": ["src/components/shared/image-gallery.tsx"],
                    "modify": ["src/components/auction/auction-detail.tsx"],
                    "depends_on": ["lucide-react", "src/lib/utils.ts"],
                    "affected": list(graph.get_affected_files("src/components/auction/auction-detail.tsx")),
                },
                "edges": [
                    {"from": "src/components/auction/auction-detail.tsx", "to": "src/components/shared/image-gallery.tsx", "action": "replace single image"},
                    {"from": "src/components/shared/image-gallery.tsx", "to": "ZoomIn/Chevron/X icons", "action": "import from lucide-react"},
                ],
                "implementation": "Create ImageGallery component with: main image (click to zoom), thumbnail strip (horizontal scroll), zoom modal (fullscreen with nav arrows). Use product images array from auction data.",
                "validation": "Click main image → zoom modal opens. Click thumbnail → main image changes. Arrow keys navigate images.",
                "anti_hallucination": {
                    "verify_data_structure": "Check auction type for images array field",
                    "a11y_requirement": "Alt text for each image: productName - view N",
                    "touch_targets": "Min 44px for all interactive elements",
                }
            },
            {
                "id": "P1.3.2",
                "name": "Add size guide modal for footwear/apparel",
                "type": "new-component",
                "risk": "low",
                "est_min": 45,
                "status": "pending",
                "nodes": {
                    "create": ["src/components/shared/size-guide.tsx"],
                    "modify": ["src/components/auction/auction-detail.tsx"],
                    "depends_on": ["src/components/motion/modal.tsx", "lucide-react"],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/components/auction/auction-detail.tsx", "to": "src/components/shared/size-guide.tsx", "action": "add trigger button + modal"},
                ],
                "implementation": "Size guide modal with tabs (Sneakers/Apparel), size conversion table (US/UK/EU/CM), fit note. Trigger button near size selector. Use existing Modal component from motion/modal.tsx.",
                "validation": "Size guide button visible on PDP. Modal opens with size table. Tab switching works.",
                "anti_hallucination": {
                    "verify_modal_component": "Read src/components/motion/modal.tsx for API",
                    "data_accuracy": "Use standard Nike/Jordan size conversion data",
                }
            },
            {
                "id": "P1.3.3",
                "name": "Add related products carousel to PDP",
                "type": "integration",
                "risk": "none",
                "est_min": 20,
                "status": "pending",
                "nodes": {
                    "modify": ["src/components/auction/auction-detail.tsx"],
                    "depends_on": ["src/lib/mock-data.ts", "src/components/shop/shop-view.tsx"],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/components/auction/auction-detail.tsx", "to": "getRelatedAuctions()", "action": "call helper from mock-data"},
                    {"from": "src/components/auction/auction-detail.tsx", "to": "ProductCard", "action": "import from shop-view"},
                ],
                "implementation": "Add 'More Like This' section at bottom of PDP. Use existing getRelatedAuctions() from mock-data.ts. Render 4 ProductCards in grid.",
                "validation": "Related products section shows 4 items. Cards link to correct PDPs. Grid responsive.",
                "anti_hallucination": {
                    "verify_helper_exists": "grep getRelatedAuctions in mock-data.ts",
                    "reuse_component": "Use existing ProductCard from shop-view.tsx",
                }
            },
            {
                "id": "P1.3.4",
                "name": "Build recently viewed items tracker + carousel",
                "type": "new-component",
                "risk": "low",
                "est_min": 45,
                "status": "pending",
                "nodes": {
                    "create": ["src/components/shared/recently-viewed.tsx"],
                    "modify": ["src/app/page.tsx", "src/app/live-auctions/[slug]/page.tsx", "src/app/shop/page.tsx"],
                    "depends_on": ["src/lib/mock-data.ts", "src/components/shop/shop-view.tsx"],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/components/shared/recently-viewed.tsx", "to": "localStorage", "action": "read/write viewed IDs"},
                    {"from": "src/app/live-auctions/[slug]/page.tsx", "to": "useRecentlyViewed()", "action": "call hook on page load"},
                    {"from": "src/app/page.tsx", "to": "RecentlyViewed component", "action": "render at bottom"},
                ],
                "implementation": "Create useRecentlyViewed hook (localStorage, max 12 items). Create RecentlyViewed component (horizontal scroll carousel). Wire into PDP (track view), homepage (show carousel), shop page.",
                "validation": "Visit PDP → item tracked. Homepage shows recently viewed carousel. Max 12 items. Horizontal scroll on mobile.",
                "anti_hallucination": {
                    "verify_storage_pattern": "localStorage key: hype-recently-viewed",
                    "mobile_pattern": "overflow-x-auto scrollbar-hide (from kaari-mobile-patterns)",
                }
            },
            {
                "id": "P1.3.5",
                "name": "Add return policy visibility on PDP",
                "type": "addition",
                "risk": "none",
                "est_min": 5,
                "status": "pending",
                "nodes": {
                    "modify": ["src/components/auction/auction-detail.tsx"],
                    "depends_on": ["lucide-react"],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/components/auction/auction-detail.tsx", "to": "ShieldCheck icon", "action": "add near bid button"},
                ],
                "implementation": "Add single line near bid button: ShieldCheck icon + 'Free returns within 7 days of delivery' + link to /terms.",
                "validation": "Return policy visible on PDP. Link to /terms works. Uses ShieldCheck icon.",
                "anti_hallucination": {
                    "verify_icon": "ShieldCheck from lucide-react",
                    "text_only": True,
                }
            },
            # Sprint 1.4 — Authentication & Trust
            {
                "id": "P1.4.1",
                "name": "Create authentication process page",
                "type": "new-page",
                "risk": "none",
                "est_min": 90,
                "status": "pending",
                "nodes": {
                    "create": ["src/app/authentication/page.tsx"],
                    "depends_on": ["src/components/layout/site-header.tsx", "src/components/layout/footer.tsx", "src/lib/motion.ts"],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/app/authentication/page.tsx", "to": "SiteHeader", "action": "import"},
                    {"from": "src/app/authentication/page.tsx", "to": "Footer", "action": "import"},
                ],
                "implementation": "Create /authentication page with: hero ('Every item. Verified by humans.'), 4-step process with photos, meet the team section, technology section, guarantee statement. Use editorial typography (font-disp for headings, serif display).",
                "validation": "Page loads at /authentication. 4 steps visible. Team section present. All brand tokens correct.",
                "anti_hallucination": {
                    "content_note": "Use placeholder images for authenticator photos. Real content comes later.",
                    "typography_rule": "font-disp for headings, font-body for body text",
                    "anti_slop": "No emoji icons, no default gradients",
                }
            },
            {
                "id": "P1.4.2",
                "name": "Add trust signals bar to homepage",
                "type": "new-section",
                "risk": "low",
                "est_min": 45,
                "status": "pending",
                "nodes": {
                    "modify": ["src/app/page.tsx"],
                    "depends_on": ["src/components/home/stats-bar.tsx", "lucide-react"],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/app/page.tsx", "to": "Trust signals section", "action": "add between HowItWorks and Footer"},
                ],
                "implementation": "Add trust section with: stats row (extend StatsShowcase - 12K+ collectors, ₹2.4 CR+ volume, 99.2% auth rate, 48hr delivery), press logos (text placeholders), security badges (SSL, Razorpay, RBI).",
                "validation": "Trust section visible on homepage. Stats use font-disp. Logos are text placeholders for now.",
                "anti_hallucination": {
                    "stats_accuracy": "Use real numbers or label as placeholders",
                    "no_external_images": "Press logos as text, not image URLs",
                    "anti_slop": "No invented metrics without 'placeholder' label",
                }
            },
            {
                "id": "P1.4.3",
                "name": "Add authentication certificate preview on PDP",
                "type": "addition",
                "risk": "none",
                "est_min": 20,
                "status": "pending",
                "nodes": {
                    "modify": ["src/components/auction/auction-detail.tsx"],
                    "depends_on": ["lucide-react"],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/components/auction/auction-detail.tsx", "to": "Certificate card in Provenance", "action": "add section"},
                ],
                "implementation": "Add certificate card in Provenance section: border-gold/20, bg-cream-3/40. Shows certificate number, authenticator name, date, location. Uses ShieldCheck icon.",
                "validation": "Certificate card visible in Provenance. All 4 fields present. Gold border, cream background.",
                "anti_hallucination": {
                    "verify_section": "Provenance section must exist in auction-detail.tsx",
                    "use_existing_tokens": "gold/20, cream-3/40, ink-muted",
                }
            },
            # Sprint 1.5 — Search
            {
                "id": "P1.5.1",
                "name": "Build search overlay with autocomplete",
                "type": "enhancement",
                "risk": "medium",
                "est_min": 90,
                "status": "pending",
                "nodes": {
                    "modify": ["src/components/layout/search-trigger.tsx"],
                    "depends_on": ["src/lib/mock-data.ts", "lucide-react"],
                    "affected": list(graph.get_affected_files("src/components/layout/search-trigger.tsx")),
                },
                "edges": [
                    {"from": "src/components/layout/search-trigger.tsx", "to": "Recent searches", "action": "localStorage read"},
                    {"from": "src/components/layout/search-trigger.tsx", "to": "Product suggestions", "action": "filter mock-data"},
                    {"from": "src/components/layout/search-trigger.tsx", "to": "Category suggestions", "action": "static list"},
                ],
                "implementation": "Enhance SearchTrigger with: input field, recent searches (localStorage), trending searches (static), product suggestions (top 5 with thumbnails), category suggestions, keyboard nav (arrow keys, Enter).",
                "validation": "Search opens overlay. Typing shows suggestions. Arrow keys navigate. Enter selects. Recent searches persist.",
                "anti_hallucination": {
                    "verify_existing": "Read search-trigger.tsx to understand current structure",
                    "a11y_requirement": "Escape closes overlay, Tab navigates suggestions",
                }
            },
        ]
    }

    # ─── PHASE 2: Competitive Parity ─────────────────────────────────────
    phase2 = {
        "id": "phase-2",
        "name": "Competitive Parity — Standard E-Commerce Features",
        "priority": "P1",
        "est_hours": 11,
        "sprints": ["2.1 Homepage", "2.2 Product Cards", "2.3 Price History", "2.4 Reserve/Urgency", "2.5 Loading States", "2.6 Editorial"],
        "tasks": [
            {
                "id": "P2.1.1",
                "name": "Add category browse section to homepage",
                "type": "new-section",
                "risk": "low",
                "est_min": 45,
                "status": "pending",
                "nodes": {
                    "modify": ["src/app/page.tsx"],
                    "depends_on": ["src/components/home/categories-grid.tsx", "src/lib/mock-data.ts"],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/app/page.tsx", "to": "CategoriesGrid", "action": "render between hero and TrendingCarousel"},
                ],
                "implementation": "Use existing CategoriesGrid component. Style as editorial cards with gradient backgrounds, icons, lot counts. 2-col mobile, 4-col tablet, 5-col desktop. Link to /shop?category=slug.",
                "validation": "Category section visible on homepage. Links work. Responsive grid. Hover states present.",
                "anti_hallucination": {
                    "verify_component_exists": "Read categories-grid.tsx first",
                    "data_source": "CATEGORIES from mock-data.ts",
                }
            },
            {
                "id": "P2.1.2",
                "name": "Add editorial sections to homepage",
                "type": "new-section",
                "risk": "low",
                "est_min": 90,
                "status": "pending",
                "nodes": {
                    "modify": ["src/app/page.tsx", "src/components/home/how-it-works.tsx"],
                    "depends_on": ["src/lib/motion.ts", "src/components/home/trending-carousel.tsx"],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/app/page.tsx", "to": "Live Right Now section", "action": "add grid of live lots"},
                    {"from": "src/app/page.tsx", "to": "HYPE Story section", "action": "add brand narrative with link to /about"},
                    {"from": "src/components/home/how-it-works.tsx", "to": "Add icons per step", "action": "enhance existing component"},
                ],
                "implementation": "Add 3 sections: (1) 'Live Right Now' - grid of 4-6 live lots with countdown, (2) Enhanced HowItWorks with icons per step, (3) 'The HYPE Story' - brand narrative with link to /about.",
                "validation": "Homepage has 3+ distinct sections beyond hero. Each section has different layout. No repetitive patterns.",
                "anti_hallucination": {
                    "anti_slop_rule": "Hero→Features→Pricing→FAQ→CTA is AI-slop pattern. Introduce unconventional section.",
                    "typography_rule": "Vary heading sizes: 32px, 24px, 20px across sections",
                }
            },
            {
                "id": "P2.1.3",
                "name": "Enhance newsletter email capture",
                "type": "enhancement",
                "risk": "none",
                "est_min": 20,
                "status": "pending",
                "nodes": {
                    "modify": ["src/components/home/stay-ahead.tsx"],
                    "depends_on": [],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/components/home/stay-ahead.tsx", "to": "Email validation", "action": "add regex check"},
                    {"from": "src/components/home/stay-ahead.tsx", "to": "Success state", "action": "add confirmation message"},
                    {"from": "src/components/home/stay-ahead.tsx", "to": "Microcopy", "action": "add 'No spam' note"},
                ],
                "implementation": "Add email validation (regex), success state with confirmation message, microcopy 'No spam. Unsubscribe anytime.' below input.",
                "validation": "Invalid email shows error. Valid submission shows success. Microcopy visible.",
                "anti_hallucination": {
                    "verify_existing": "Read stay-ahead.tsx to understand current form structure",
                }
            },
            {
                "id": "P2.2.1",
                "name": "Add compare-at-price / retail price to product cards",
                "type": "enhancement",
                "risk": "none",
                "est_min": 15,
                "status": "pending",
                "nodes": {
                    "modify": ["src/components/shop/shop-view.tsx"],
                    "depends_on": ["src/lib/utils.ts"],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/components/shop/shop-view.tsx", "to": "auction.retail field", "action": "display with strikethrough"},
                ],
                "implementation": "Below current bid on cards: show retail price with strikethrough if auction.retail exists. Show percentage difference in gold.",
                "validation": "Cards with retail data show strikethrough price. Percentage in gold color.",
                "anti_hallucination": {
                    "verify_field": "Check Auction type for retail field",
                    "use_formatINR": "Use existing formatINR from lib/utils",
                }
            },
            {
                "id": "P2.2.2",
                "name": "Add market data (last sale, ask) to product cards",
                "type": "enhancement",
                "risk": "none",
                "est_min": 10,
                "status": "pending",
                "nodes": {
                    "modify": ["src/components/shop/shop-view.tsx"],
                    "depends_on": ["src/lib/utils.ts"],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/components/shop/shop-view.tsx", "to": "auction.lastSale", "action": "display on grid view cards"},
                    {"from": "src/components/shop/shop-view.tsx", "to": "auction.lowestAsk", "action": "display on grid view cards"},
                ],
                "implementation": "Add small data line on grid-view cards: 'Last sale: ₹X · Ask: ₹Y'. text-[9px] text-ink-dim.",
                "validation": "Market data visible on grid cards. Not on list view. Correct formatting.",
                "anti_hallucination": {
                    "verify_fields": "Check Auction type for lastSale and lowestAsk",
                }
            },
            {
                "id": "P2.2.3",
                "name": "Add quick view modal on product cards",
                "type": "new-component",
                "risk": "low",
                "est_min": 60,
                "status": "pending",
                "nodes": {
                    "create": ["src/components/shop/quick-view.tsx"],
                    "modify": ["src/components/shop/shop-view.tsx"],
                    "depends_on": ["src/components/motion/modal.tsx", "lucide-react"],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/components/shop/shop-view.tsx", "to": "src/components/shop/quick-view.tsx", "action": "trigger on card hover"},
                ],
                "implementation": "QuickView modal appears on product card hover (desktop only). Shows: large image, name, brand, condition, size, current bid + timer, Place Bid button, link to full PDP. Use existing Modal component.",
                "validation": "Hover on card → quick view button appears. Click → modal opens. All fields display. Modal closes on Escape.",
                "anti_hallucination": {
                    "desktop_only": "hidden md:block for trigger",
                    "verify_modal_api": "Read motion/modal.tsx for open/close pattern",
                }
            },
            {
                "id": "P2.3.1",
                "name": "Add price history chart to PDP using Recharts",
                "type": "new-component",
                "risk": "low",
                "est_min": 45,
                "status": "pending",
                "nodes": {
                    "create": ["src/components/auction/price-history-chart.tsx"],
                    "modify": ["src/components/auction/auction-detail.tsx"],
                    "depends_on": ["recharts", "src/lib/utils.ts"],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/components/auction/price-history-chart.tsx", "to": "recharts", "action": "LineChart, XAxis, YAxis, Tooltip, ReferenceLine"},
                    {"from": "src/components/auction/auction-detail.tsx", "to": "PriceHistoryChart", "action": "import + render between bid and provenance"},
                ],
                "implementation": "Create PriceHistoryChart with Recharts. Line chart showing monthly prices. Reference line for retail price. Custom tooltip with formatINR. Warm cream styling matching brand tokens.",
                "validation": "Chart renders on PDP. Hover shows tooltip with price. Retail line visible. Responsive.",
                "anti_hallucination": {
                    "verify_dependency": "recharts already in package.json",
                    "chart_colors": "Use brand tokens: ink (#0A0908) for line, gold (#C09A4E) for retail line",
                    "data_source": "Generate mock price data from auction.marketData",
                }
            },
            {
                "id": "P2.3.2",
                "name": "Add bid history visualization on PDP",
                "type": "addition",
                "risk": "none",
                "est_min": 30,
                "status": "pending",
                "nodes": {
                    "modify": ["src/components/auction/auction-detail.tsx"],
                    "depends_on": ["src/lib/utils.ts"],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/components/auction/auction-detail.tsx", "to": "auction.bidHistory", "action": "render as timeline list"},
                ],
                "implementation": "Add bid history section showing: bidder avatar (initial), name, amount, time. Styled as list with hairline dividers. Below bid section.",
                "validation": "Bid history shows all bids from auction.bidHistory. Sorted newest first. Correct formatting.",
                "anti_hallucination": {
                    "verify_data": "Check Auction type for bidHistory array structure",
                }
            },
            {
                "id": "P2.4.1",
                "name": "Add reserve price not met indicator",
                "type": "addition",
                "risk": "none",
                "est_min": 15,
                "status": "pending",
                "nodes": {
                    "modify": ["src/components/auction/auction-detail.tsx", "src/components/shop/shop-view.tsx"],
                    "depends_on": [],
                    "affected": [],
                },
                "edges": [
                    {"from": "auction-detail", "to": "auction.reserveMet", "action": "conditional indicator"},
                    {"from": "shop-view", "to": "auction.reserveMet", "action": "amber dot on card"},
                ],
                "implementation": "PDP: Show amber badge 'Reserve not yet met' with pulse dot when !auction.reserveMet. Cards: Show small amber dot.",
                "validation": "Reserve indicator shows on lots where reserve not met. Amber color, pulse animation on PDP.",
                "anti_hallucination": {
                    "verify_field": "Check Auction type for reserveMet boolean",
                }
            },
            {
                "id": "P2.4.2",
                "name": "Add urgency patterns to live lots",
                "type": "enhancement",
                "risk": "low",
                "est_min": 30,
                "status": "pending",
                "nodes": {
                    "modify": [
                        "src/components/shop/shop-view.tsx",
                        "src/components/auction/auction-detail.tsx",
                        "src/components/shared/timer.tsx",
                    ],
                    "depends_on": ["src/lib/utils.ts"],
                    "affected": [],
                },
                "edges": [
                    {"from": "shop-view", "to": "Timer component", "action": "enhance with red urgency when < 10 min"},
                    {"from": "shop-view", "to": "Bidder count", "action": "add 'N people bidding' indicator"},
                    {"from": "auction-detail", "to": "Last chance badge", "action": "add when closing within 10 min"},
                ],
                "implementation": "Red timer text when < 10 min remaining. 'N people bidding' indicator on live lots. 'Last chance' badge on lots closing within 10 min. Bid activity pulse animation.",
                "validation": "Timer turns red near end. Bidder count visible. Last chance badge appears. Pulse animation works.",
                "anti_hallucination": {
                    "verify_timer": "Read timer.tsx to understand current countdown implementation",
                    "animation_constraint": "animate-pulse only, no custom keyframes",
                }
            },
            {
                "id": "P2.5.1",
                "name": "Add skeleton loading states to key pages",
                "type": "enhancement",
                "risk": "low",
                "est_min": 60,
                "status": "pending",
                "nodes": {
                    "modify": [
                        "src/app/shop/page.tsx",
                        "src/app/live-auctions/[slug]/page.tsx",
                        "src/app/live-auctions/page.tsx",
                        "src/app/account/orders/page.tsx",
                    ],
                    "depends_on": ["src/components/ui/skeleton.tsx", "src/components/motion/skeleton.tsx"],
                    "affected": [],
                },
                "edges": [
                    {"from": "each page", "to": "Skeleton components", "action": "show during loading state"},
                ],
                "implementation": "Add skeleton cards to shop page (8 cards), PDP skeleton (image + text blocks), auction list skeleton, account page skeletons. Use existing Skeleton component + shimmer animation.",
                "validation": "Pages show skeletons during loading. No blank white screen. Shimmer animation works.",
                "anti_hallucination": {
                    "verify_components": "Read ui/skeleton.tsx and motion/skeleton.tsx for available components",
                    "use_shimmer": "Check if shimmer class exists in globals.css",
                }
            },
            {
                "id": "P2.5.2",
                "name": "Add error boundaries to key sections",
                "type": "enhancement",
                "risk": "low",
                "est_min": 45,
                "status": "pending",
                "nodes": {
                    "modify": ["src/app/error.tsx"],
                    "create": ["src/components/shared/error-boundary.tsx"],
                    "depends_on": [],
                    "affected": [],
                },
                "edges": [
                    {"from": "product grid section", "to": "ErrorBoundary", "action": "wrap component"},
                    {"from": "auction detail", "to": "ErrorBoundary", "action": "wrap component"},
                    {"from": "dashboard widgets", "to": "ErrorBoundary", "action": "wrap component"},
                ],
                "implementation": "Create React error boundary component. Wrap: product grid, auction detail sections, dashboard widgets. Show graceful fallback with retry button.",
                "validation": "Throw error in component → error boundary catches. Fallback shows with retry. No white screen.",
                "anti_hallucination": {
                    "verify_existing": "Read error.tsx for existing error page pattern",
                }
            },
            {
                "id": "P2.6.1",
                "name": "Create Journal / Stories section",
                "type": "new-pages",
                "risk": "none",
                "est_min": 120,
                "status": "pending",
                "nodes": {
                    "create": ["src/app/journal/page.tsx", "src/app/journal/[slug]/page.tsx"],
                    "depends_on": ["src/components/layout/site-header.tsx", "src/components/layout/footer.tsx", "src/lib/motion.ts"],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/app/journal/page.tsx", "to": "Article cards", "action": "grid of editorial cards"},
                    {"from": "src/app/journal/[slug]/page.tsx", "to": "Long-form article layout", "action": "serif display headings, 65ch max-width"},
                ],
                "implementation": "Journal index page with editorial cards (image, title, excerpt, date). Article page with long-form layout (serif headings, 65ch body, pull quotes). 3 mock articles: authentication guide, market insights, style lookbook.",
                "validation": "Journal page shows article grid. Article page renders long-form content. Typography correct.",
                "anti_hallucination": {
                    "typography_rule": "font-disp for headings, 65ch max-width for body, line-height 1.6",
                    "anti_slop": "No filler copy - use real article titles and excerpts",
                }
            },
            {
                "id": "P2.6.2",
                "name": "Enhance About page with brand narrative",
                "type": "enhancement",
                "risk": "none",
                "est_min": 60,
                "status": "pending",
                "nodes": {
                    "modify": ["src/app/about/page.tsx"],
                    "depends_on": ["src/lib/motion.ts"],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/app/about/page.tsx", "to": "Brand heritage narrative", "action": "add editorial section"},
                    {"from": "src/app/about/page.tsx", "to": "Mission statement", "action": "add display typography section"},
                    {"from": "src/app/about/page.tsx", "to": "Timeline", "action": "add milestone timeline"},
                ],
                "implementation": "Enhance about page with: full brand narrative (editorial typography), mission statement (serif display), team section (photos + bios), timeline of milestones.",
                "validation": "About page has narrative, mission, team, timeline. All use brand tokens. Editorial typography.",
                "anti_hallucination": {
                    "anti_slop": "Real brand story, no 'Lorem ipsum' or filler",
                    "typography": "font-disp for headings, italic serif for quotes",
                }
            },
        ]
    }

    # ─── PHASE 3: Luxury Parity ──────────────────────────────────────────
    phase3 = {
        "id": "phase-3",
        "name": "Luxury Parity — Premium Differentiating Features",
        "priority": "P2",
        "est_hours": 14,
        "sprints": ["3.1 Live Bidding", "3.2 Communication", "3.3 Mobile UX", "3.4 Seller & Loyalty", "3.5 PWA & Notifications"],
        "tasks": [
            {
                "id": "P3.1.1",
                "name": "Build live bidding interface with WebSocket",
                "type": "new-component",
                "risk": "high",
                "est_min": 300,
                "status": "pending",
                "nodes": {
                    "create": ["src/components/auction/live-bidding.tsx"],
                    "modify": ["src/components/auction/auction-detail.tsx"],
                    "depends_on": ["src/lib/utils.ts", "src/components/motion/modal.tsx", "lucide-react"],
                    "affected": list(graph.get_affected_files("src/components/auction/auction-detail.tsx")),
                },
                "edges": [
                    {"from": "live-bidding.tsx", "to": "WebSocket API", "action": "connect for real-time updates"},
                    {"from": "live-bidding.tsx", "to": "Bid increment buttons", "action": "+500/+1000/+2000/+5000"},
                    {"from": "live-bidding.tsx", "to": "Custom amount input", "action": "number input with validation"},
                    {"from": "live-bidding.tsx", "to": "Max bid toggle", "action": "proxy bidding checkbox"},
                    {"from": "live-bidding.tsx", "to": "Toast notifications", "action": "new bid / outbid toasts"},
                ],
                "implementation": "MAJOR FEATURE. Create LiveBidding component with: WebSocket connection for real-time updates, bid increment buttons, custom amount input, max bid toggle, bid confirmation modal, toast notifications for new bids and outbids, activity feed. Requires WebSocket backend.",
                "validation": "WebSocket connects. Bid increments work. Confirmation modal appears. Toasts fire on events. Real-time updates sync.",
                "anti_hallucination": {
                    "websocket_note": "WebSocket backend NOT YET IMPLEMENTED. UI-only for now.",
                    "state_management": "Use useState for bid amount, currentBid, bidHistory",
                    "error_handling": "Handle WebSocket disconnect gracefully",
                    "backend_dependency": "Requires /api/bids/[id]/ws endpoint",
                }
            },
            {
                "id": "P3.1.2",
                "name": "Add bid confirmation modal and toast notifications",
                "type": "new-component",
                "risk": "low",
                "est_min": 60,
                "status": "pending",
                "nodes": {
                    "create": ["src/components/auction/bid-confirmation.tsx"],
                    "modify": ["src/components/auction/live-bidding.tsx"],
                    "depends_on": ["src/components/motion/modal.tsx", "src/components/motion/toast.tsx"],
                    "affected": [],
                },
                "edges": [
                    {"from": "live-bidding.tsx", "to": "BidConfirmation modal", "action": "open on Place Bid click"},
                    {"from": "live-bidding.tsx", "to": "Toast", "action": "fire on bid placed / outbid"},
                ],
                "implementation": "BidConfirmation modal: shows bid amount, product name, asks for confirmation. Toast: success ('Bid placed!') and warning ('You've been outbid!'). Use existing Modal and Toast components.",
                "validation": "Click Place Bid → confirmation modal opens. Confirm → toast fires. Outbid → warning toast.",
                "anti_hallucination": {
                    "verify_components": "Read motion/modal.tsx and motion/toast.tsx for APIs",
                    "motion_constraint": "duration-200 ease-out, no bouncy animations",
                }
            },
            {
                "id": "P3.2.1",
                "name": "Add WhatsApp floating button for support",
                "type": "addition",
                "risk": "none",
                "est_min": 15,
                "status": "pending",
                "nodes": {
                    "modify": ["src/app/layout.tsx"],
                    "depends_on": ["lucide-react"],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/app/layout.tsx", "to": "WhatsApp floating button", "action": "add conditionally on PDP/sell/contact"},
                ],
                "implementation": "Floating WhatsApp button (bottom-right) visible on PDP (items > ₹50K), Sell With Us, Contact pages. Opens wa.me link with pre-filled message. Green circle, MessageCircle icon.",
                "validation": "WhatsApp button visible on correct pages. Link opens WhatsApp. Pre-filled message correct.",
                "anti_hallucination": {
                    "url_pattern": "https://wa.me/PHONE?text=ENCODED_MESSAGE",
                    "conditional_render": "Only on specific routes, not globally",
                }
            },
            {
                "id": "P3.2.2",
                "name": "Add 'Talk to a Specialist' CTA on high-value lots",
                "type": "addition",
                "risk": "none",
                "est_min": 15,
                "status": "pending",
                "nodes": {
                    "modify": ["src/components/auction/auction-detail.tsx"],
                    "depends_on": ["lucide-react"],
                    "affected": [],
                },
                "edges": [
                    {"from": "auction-detail.tsx", "to": "Specialist CTA card", "action": "conditional render for lots > ₹1L"},
                ],
                "implementation": "Show specialist CTA card on PDP for lots > ₹1L: Headphones icon, 'Questions about this lot?', 'Talk to specialist →' link to /contact.",
                "validation": "CTA visible only on lots > ₹1L. Link to /contact works. Icon present.",
                "anti_hallucination": {
                    "threshold": "currentBid > 100000 (₹1L)",
                    "verify_icon": "Headphones from lucide-react",
                }
            },
            {
                "id": "P3.3.1",
                "name": "Add mobile bottom tab bar",
                "type": "new-component",
                "risk": "low",
                "est_min": 30,
                "status": "pending",
                "nodes": {
                    "create": ["src/components/layout/mobile-tab-bar.tsx"],
                    "modify": ["src/app/layout.tsx"],
                    "depends_on": ["lucide-react", "next/navigation"],
                    "affected": [],
                },
                "edges": [
                    {"from": "src/app/layout.tsx", "to": "MobileTabBar", "action": "conditional render on mobile"},
                    {"from": "MobileTabBar", "to": "usePathname", "action": "determine active tab"},
                ],
                "implementation": "Mobile bottom tab bar: Home, Browse, Live, Cart, Account. Fixed bottom, z-50, md:hidden. Active tab highlighted in gold. Icons from lucide-react.",
                "validation": "Tab bar visible on mobile only. Active tab highlighted. All tabs navigate correctly.",
                "anti_hallucination": {
                    "mobile_only": "md:hidden class",
                    "touch_targets": "Min 44px height per tab",
                    "a11y": "aria-label on each tab",
                }
            },
            {
                "id": "P3.3.2",
                "name": "Add sticky bottom action sheet on mobile PDP",
                "type": "addition",
                "risk": "low",
                "est_min": 20,
                "status": "pending",
                "nodes": {
                    "modify": ["src/components/auction/auction-detail.tsx"],
                    "depends_on": ["src/lib/utils.ts"],
                    "affected": [],
                },
                "edges": [
                    {"from": "auction-detail.tsx", "to": "Sticky bid bar", "action": "add md:hidden fixed bottom bar"},
                ],
                "implementation": "Fixed bottom bar on mobile: current bid on left, Place Bid button on right. bg-cream-2/95 backdrop-blur. Positioned above mobile tab bar (bottom-[60px]).",
                "validation": "Sticky bar visible on mobile PDP only. Shows current bid + Place Bid button. Doesn't overlap tab bar.",
                "anti_hallucination": {
                    "mobile_only": "md:hidden class",
                    "position": "bottom-[60px] to avoid tab bar overlap",
                    "use_formatINR": "formatINR for price display",
                }
            },
            {
                "id": "P3.4.1",
                "name": "Build seller rating / verification system UI",
                "type": "new-component",
                "risk": "low",
                "est_min": 60,
                "status": "pending",
                "nodes": {
                    "create": ["src/components/seller/seller-info.tsx"],
                    "modify": ["src/components/auction/auction-detail.tsx"],
                    "depends_on": ["lucide-react"],
                    "affected": [],
                },
                "edges": [
                    {"from": "auction-detail.tsx", "to": "SellerInfo", "action": "render in lot details"},
                    {"from": "SellerInfo", "to": "seller data", "action": "display rating, verification, stats"},
                ],
                "implementation": "SellerInfo component showing: verification badge, star rating, response time, join date, total sales. Rendered on PDP. Backend data later.",
                "validation": "Seller info shows on PDP. All fields display. Verification badge visible.",
                "anti_hallucination": {
                    "data_note": "Mock seller data for now. Real data from API later.",
                    "no_backend": "UI only in this phase",
                }
            },
            {
                "id": "P3.4.2",
                "name": "Design loyalty / membership program page",
                "type": "new-page",
                "risk": "none",
                "est_min": 90,
                "status": "pending",
                "nodes": {
                    "create": ["src/app/membership/page.tsx"],
                    "depends_on": ["src/components/layout/site-header.tsx", "src/components/layout/footer.tsx", "src/lib/motion.ts"],
                    "affected": [],
                },
                "edges": [
                    {"from": "membership page", "to": "Tier cards", "action": "3 tiers: Collector, Enthusiast, Connoisseur"},
                ],
                "implementation": "Membership page with 3 tiers: Collector (0-5 purchases), Enthusiast (5-20, reduced fees, early access), Connoisseur (20+, dedicated support, exclusive lots). Each tier has card with benefits list.",
                "validation": "3 tiers visible. Benefits listed per tier. Responsive. Brand tokens correct.",
                "anti_hallucination": {
                    "anti_slop": "Real benefit descriptions, no 'Feature 1/2/3'",
                    "typography": "font-disp for tier names, font-body for benefits",
                }
            },
            {
                "id": "P3.5.1",
                "name": "Add PWA manifest and service worker",
                "type": "config",
                "risk": "medium",
                "est_min": 60,
                "status": "pending",
                "nodes": {
                    "create": ["public/manifest.json", "public/sw.js"],
                    "modify": ["src/app/layout.tsx"],
                    "depends_on": [],
                    "affected": [],
                },
                "edges": [
                    {"from": "layout.tsx", "to": "manifest.json", "action": "link in <head>"},
                    {"from": "layout.tsx", "to": "sw.js", "action": "register service worker"},
                ],
                "implementation": "Create manifest.json (name, icons, theme_color, background_color). Create service worker for offline caching. Register SW in layout.tsx. Add install prompt.",
                "validation": "PWA install prompt appears. Offline mode shows cached pages. Manifest valid.",
                "anti_hallucination": {
                    "icons_note": "Use placeholder icons. Real PWA icons needed.",
                    "cache_strategy": "Cache-first for static, network-first for API",
                }
            },
            {
                "id": "P3.5.2",
                "name": "Build notification system UI",
                "type": "new-component",
                "risk": "low",
                "est_min": 90,
                "status": "pending",
                "nodes": {
                    "create": ["src/components/notifications/notification-center.tsx", "src/app/account/notifications/page.tsx"],
                    "modify": ["src/components/layout/site-header.tsx"],
                    "depends_on": ["lucide-react", "src/lib/utils.ts"],
                    "affected": [],
                },
                "edges": [
                    {"from": "site-header.tsx", "to": "Bell icon", "action": "add notification bell"},
                    {"from": "notification-center.tsx", "to": "localStorage", "action": "store preferences"},
                ],
                "implementation": "NotificationCenter component (dropdown from header bell icon). Notifications page in account settings. Types: bid alerts, watchlist updates, price drops, new lot alerts. localStorage for now.",
                "validation": "Bell icon in header. Dropdown shows notifications. Preferences save. Types work.",
                "anti_hallucination": {
                    "data_note": "localStorage-based. Push notifications require backend.",
                    "no_backend": "UI only in this phase",
                }
            },
        ]
    }

    task_graph["phases"] = [phase0, phase1, phase2, phase3]

    # Compute task-to-file impact map
    task_graph["impact_map"] = {}
    for phase in task_graph["phases"]:
        for task in phase["tasks"]:
            for f in task["nodes"].get("modify", []) + task["nodes"].get("create", []):
                if f not in task_graph["impact_map"]:
                    task_graph["impact_map"][f] = []
                task_graph["impact_map"][f].append(task["id"])

    # Compute parallel execution groups (tasks with no shared files)
    task_graph["parallel_groups"] = compute_parallel_groups(task_graph)

    return task_graph


def compute_parallel_groups(task_graph: dict) -> list[list[str]]:
    """Group tasks that can be executed in parallel (no shared file modifications)."""
    all_tasks = []
    for phase in task_graph["phases"]:
        for task in phase["tasks"]:
            files = set(task["nodes"].get("modify", []) + task["nodes"].get("create", []))
            all_tasks.append((task["id"], files))

    groups = []
    assigned = set()
    for task_id, files in all_tasks:
        if task_id in assigned:
            continue
        group = [task_id]
        group_files = files.copy()
        for other_id, other_files in all_tasks:
            if other_id not in assigned and other_id != task_id:
                if not group_files.intersection(other_files):
                    group.append(other_id)
                    group_files.update(other_files)
        groups.append(group)
        assigned.update(group)

    return groups


# ─── Dashboard Generator ─────────────────────────────────────────────────────

def generate_dashboard(task_graph: dict, graph: FileDependencyGraph) -> str:
    """Generate a live-tracking HTML dashboard with graph visualization."""

    total_tasks = sum(len(p["tasks"]) for p in task_graph["phases"])
    completed = sum(1 for p in task_graph["phases"] for t in p["tasks"] if t["status"] == "completed")
    in_progress = sum(1 for p in task_graph["phases"] for t in p["tasks"] if t["status"] == "in_progress")
    pending = total_tasks - completed - in_progress

    god_files = graph.get_god_files()

    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>HYPE Implementation Tracker</title>
<script src="https://cdn.jsdelivr.net/npm/vis-network@9.1.6/standalone/umd/vis-network.min.js"></script>
<style>
  :root {{
    --ink: #0A0908; --cream: #FAF7F1; --cream-2: #FAF7F1; --cream-3: #F0EBE3;
    --gold: #C09A4E; --gold-dark: #8B7235; --line: #D6C8B4;
    --success: #2D6A4F; --warning: #B8860B; --danger: #8B1F2A;
  }}
  * {{ margin: 0; padding: 0; box-sizing: border-box; }}
  body {{ font-family: 'DM Sans', system-ui, sans-serif; background: var(--cream); color: var(--ink); }}
  .header {{ background: var(--ink); color: var(--cream-2); padding: 24px 32px; }}
  .header h1 {{ font-family: 'Instrument Serif', serif; font-size: 32px; font-weight: 400; }}
  .header p {{ font-size: 12px; color: #8B8579; margin-top: 4px; text-transform: uppercase; letter-spacing: 0.14em; }}
  .stats {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; padding: 24px 32px; background: var(--cream-3); border-bottom: 1px solid var(--line); }}
  .stat {{ text-align: center; }}
  .stat-value {{ font-family: 'Instrument Serif', serif; font-size: 36px; }}
  .stat-label {{ font-size: 10px; text-transform: uppercase; letter-spacing: 0.14em; color: #6B645A; }}
  .container {{ display: grid; grid-template-columns: 1fr 1fr; gap: 0; }}
  .sidebar {{ border-right: 1px solid var(--line); max-height: calc(100vh - 180px); overflow-y: auto; }}
  .phase {{ border-bottom: 1px solid var(--line); }}
  .phase-header {{ padding: 16px 24px; cursor: pointer; display: flex; justify-content: space-between; align-items: center; }}
  .phase-header:hover {{ background: var(--cream-3); }}
  .phase-name {{ font-family: 'Instrument Serif', serif; font-size: 18px; }}
  .phase-badge {{ font-size: 10px; text-transform: uppercase; letter-spacing: 0.14em; padding: 2px 8px; border-radius: 999px; }}
  .badge-p0 {{ background: var(--danger); color: white; }}
  .badge-p1 {{ background: var(--warning); color: white; }}
  .badge-p2 {{ background: #6B645A; color: white; }}
  .task {{ padding: 12px 24px 12px 40px; border-top: 1px solid var(--line)/40; cursor: pointer; transition: background 0.15s; }}
  .task:hover {{ background: var(--cream-3); }}
  .task-id {{ font-size: 10px; text-transform: uppercase; letter-spacing: 0.14em; color: #6B645A; }}
  .task-name {{ font-size: 13px; margin-top: 2px; }}
  .task-meta {{ display: flex; gap: 12px; margin-top: 4px; font-size: 11px; color: #6B645A; }}
  .status-dot {{ display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 6px; }}
  .dot-pending {{ background: var(--line); }}
  .dot-progress {{ background: var(--gold); animation: pulse 2s infinite; }}
  .dot-done {{ background: var(--success); }}
  @keyframes pulse {{ 0%, 100% {{ opacity: 1; }} 50% {{ opacity: 0.5; }} }}
  .main {{ padding: 24px; }}
  .detail-panel {{ display: none; }}
  .detail-panel.active {{ display: block; }}
  .detail-title {{ font-family: 'Instrument Serif', serif; font-size: 24px; margin-bottom: 16px; }}
  .detail-section {{ margin-bottom: 20px; }}
  .detail-section h3 {{ font-size: 10px; text-transform: uppercase; letter-spacing: 0.14em; color: #6B645A; margin-bottom: 8px; }}
  .file-node {{ display: inline-block; padding: 4px 10px; background: var(--cream-3); border: 1px solid var(--line); border-radius: 4px; font-size: 11px; font-family: monospace; margin: 2px; }}
  .file-node.modify {{ border-color: var(--gold); background: #FFF8E7; }}
  .file-node.create {{ border-color: var(--success); background: #E8F5E9; }}
  .edge-row {{ display: flex; align-items: center; gap: 8px; padding: 6px 0; font-size: 12px; border-bottom: 1px solid var(--line)/40; }}
  .edge-arrow {{ color: var(--gold); }}
  .graph-container {{ height: 400px; border: 1px solid var(--line); border-radius: 8px; margin-top: 16px; background: var(--cream-2); }}
  .god-files {{ margin-top: 20px; }}
  .god-file {{ display: flex; justify-content: space-between; padding: 8px 12px; border-bottom: 1px solid var(--line)/40; font-size: 12px; }}
  .god-impact {{ color: var(--gold-dark); font-weight: 600; }}
  .progress-bar {{ height: 4px; background: var(--line); border-radius: 2px; margin-top: 8px; }}
  .progress-fill {{ height: 100%; background: var(--success); border-radius: 2px; transition: width 0.3s; }}
</style>
</head>
<body>
<div class="header">
  <h1>HYPE Implementation Tracker</h1>
  <p>Graph-based task orchestration · {total_tasks} atomic tasks · {len(graph.nodes)} files · {len(graph.edges)} edges</p>
</div>
<div class="stats">
  <div class="stat"><div class="stat-value">{total_tasks}</div><div class="stat-label">Total Tasks</div></div>
  <div class="stat"><div class="stat-value" style="color: var(--success)">{completed}</div><div class="stat-label">Completed</div></div>
  <div class="stat"><div class="stat-value" style="color: var(--gold)">{in_progress}</div><div class="stat-label">In Progress</div></div>
  <div class="stat"><div class="stat-value" style="color: #6B645A">{pending}</div><div class="stat-label">Pending</div></div>
</div>
<div class="container">
  <div class="sidebar">"""

    for phase in task_graph["phases"]:
        badge_class = f"badge-{phase['priority'].lower()}"
        html += f"""
    <div class="phase">
      <div class="phase-header" onclick="togglePhase('{phase['id']}')">
        <span class="phase-name">{phase['name']}</span>
        <span class="phase-badge {badge_class}">{phase['priority']}</span>
      </div>
      <div id="{phase['id']}-tasks">"""
        for task in phase["tasks"]:
            status_class = "dot-pending"
            if task["status"] == "in_progress":
                status_class = "dot-progress"
            elif task["status"] == "completed":
                status_class = "dot-done"
            html += f"""
        <div class="task" onclick="showTaskDetail('{task['id']}')">
          <span class="status-dot {status_class}"></span>
          <span class="task-id">{task['id']}</span>
          <div class="task-name">{task['name']}</div>
          <div class="task-meta">
            <span>{task.get('est_min', '?')} min</span>
            <span>{task['type']}</span>
            <span>risk: {task['risk']}</span>
          </div>
        </div>"""
        html += """
      </div>
    </div>"""

    html += """
  </div>
  <div class="main">
    <div id="detail-panel" class="detail-panel">
      <div class="detail-title" id="detail-title">Select a task</div>
      <div id="detail-content"></div>
    </div>
    <div id="overview-panel">
      <h2 style="font-family: 'Instrument Serif', serif; font-size: 20px; margin-bottom: 12px;">File Dependency Graph</h2>
      <div id="graph" class="graph-container"></div>
      <div class="god-files">
        <h3 style="font-size: 10px; text-transform: uppercase; letter-spacing: 0.14em; color: #6B645A; margin-bottom: 8px;">God Files (highest impact)</h3>"""

    for f, impact in god_files[:10]:
        html += f"""
        <div class="god-file"><span>{f}</span><span class="god-impact">→ {impact} files</span></div>"""

    html += f"""
      </div>
      <h3 style="font-size: 10px; text-transform: uppercase; letter-spacing: 0.14em; color: #6B645A; margin: 20px 0 8px;">Parallel Execution Groups</h3>"""

    for i, group in enumerate(task_graph["parallel_groups"][:5]):
        html += f"""
      <div style="margin-bottom: 8px; font-size: 12px;"><strong>Group {i+1}:</strong> {', '.join(group[:6])}{'...' if len(group) > 6 else ''}</div>"""

    html += """
    </div>
  </div>
</div>

<script>
const taskGraph = """ + json.dumps(task_graph, indent=2) + """;

// Task data for detail panel
const tasks = {};
taskGraph.phases.forEach(p => p.tasks.forEach(t => tasks[t.id] = t));

function showTaskDetail(id) {
  const task = tasks[id];
  const panel = document.getElementById('detail-panel');
  const overview = document.getElementById('overview-panel');
  panel.classList.add('active');
  overview.style.display = 'none';

  document.getElementById('detail-title').textContent = `${task.id} — ${task.name}`;

  let html = `<div class="detail-section"><h3>Implementation</h3><p style="font-size: 13px; line-height: 1.6;">${task.implementation}</p></div>`;

  html += `<div class="detail-section"><h3>File Nodes</h3>`;
  if (task.nodes.modify) task.nodes.modify.forEach(f => html += `<span class="file-node modify">${f}</span>`);
  if (task.nodes.create) task.nodes.create.forEach(f => html += `<span class="file-node create">${f}</span>`);
  if (task.nodes.depends_on) task.nodes.depends_on.forEach(f => html += `<span class="file-node">${f}</span>`);
  html += `</div>`;

  html += `<div class="detail-section"><h3>Dependency Edges</h3>`;
  if (task.edges) task.edges.forEach(e => {
    html += `<div class="edge-row"><span>${e.from}</span><span class="edge-arrow">→</span><span>${e.action}: ${e.to}</span></div>`;
  });
  html += `</div>`;

  html += `<div class="detail-section"><h3>Validation</h3><p style="font-size: 13px; line-height: 1.6;">${task.validation}</p></div>`;

  html += `<div class="detail-section"><h3>Anti-Hallucination Guards</h3>`;
  if (task.anti_hallucination) {
    Object.entries(task.anti_hallucination).forEach(([k, v]) => {
      html += `<div style="font-size: 12px; padding: 4px 0;"><strong>${k}:</strong> ${v}</div>`;
    });
  }
  html += `</div>`;

  html += `<div class="task-meta" style="margin-top: 16px;"><span>${task.est_min} min</span><span>${task.type}</span><span>risk: ${task.risk}</span></div>`;

  document.getElementById('detail-content').innerHTML = html;
}

function togglePhase(id) {
  const el = document.getElementById(id + '-tasks');
  el.style.display = el.style.display === 'none' ? 'block' : 'none';
}

// Vis.js dependency graph
const nodes = new vis.DataSet(["""

    # Add graph nodes
    type_colors = {
        "page": "#8B1F2A",
        "component": "#C09A4E",
        "ui-component": "#2D6A4F",
        "layout": "#6B645A",
        "lib": "#0A0908",
        "shared-component": "#B8860B",
        "stylesheet": "#4A4036",
    }
    node_entries = []
    for path, info in graph.nodes.items():
        color = type_colors.get(info["type"], "#6B645A")
        size = max(10, min(30, info["impact_score"] * 3 + 10))
        short_name = path.split("/")[-1].replace(".tsx", "").replace(".ts", "")
        node_entries.append(f"""{{ id: '{path}', label: '{short_name}', color: '{color}', size: {size}, title: '{path}' }}""")
    html += ",\n".join(node_entries[:50])  # Limit to avoid huge HTML

    html += """]);
const edges = new vis.DataSet(["""

    # Add graph edges
    edge_entries = []
    for src, tgt, _ in graph.edges[:100]:  # Limit edges
        edge_entries.append(f"""{{ from: '{src}', to: '{tgt}', arrows: 'to', color: '#D6C8B4' }}""")
    html += ",\n".join(edge_entries)

    html += """]);
const container = document.getElementById('graph');
const network = new vis.Network(container, { nodes, edges }, {
  physics: { enabled: true, stabilization: { iterations: 200 } },
  interaction: { hover: true, tooltipDelay: 100 },
  layout: { improvedLayout: true }
});
</script>
</body>
</html>"""

    return html


# ─── Main ─────────────────────────────────────────────────────────────────────

def main():
    if len(sys.argv) < 2:
        print("Usage: python TASK-GRAPH-ENGINE.py [build|tasks|dashboard|status]")
        sys.exit(1)

    cmd = sys.argv[1]

    if cmd == "build":
        print("Building file dependency graph...")
        graph = FileDependencyGraph().build()
        print(f"  {len(graph.nodes)} files, {len(graph.edges)} edges")
        print(f"  God files (top 10):")
        for f, impact in graph.get_god_files()[:10]:
            print(f"    {f} → affects {impact} files")
        graph_json = graph.to_dict()
        OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
        (OUTPUT_DIR / "file-dependency-graph.json").write_text(json.dumps(graph_json, indent=2))
        print(f"  Saved to docs/swarm-output/file-dependency-graph.json")

    elif cmd == "tasks":
        print("Building file dependency graph...")
        graph = FileDependencyGraph().build()
        print("Generating atomic task graph...")
        task_graph = generate_atomic_task_graph(graph)
        OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
        (OUTPUT_DIR / "atomic-task-graph.json").write_text(json.dumps(task_graph, indent=2))
        total = sum(len(p["tasks"]) for p in task_graph["phases"])
        print(f"  {total} atomic tasks across {len(task_graph['phases'])} phases")
        print(f"  {len(task_graph['parallel_groups'])} parallel execution groups")
        print(f"  Saved to docs/swarm-output/atomic-task-graph.json")

    elif cmd == "dashboard":
        print("Building file dependency graph...")
        graph = FileDependencyGraph().build()
        print("Generating atomic task graph...")
        task_graph = generate_atomic_task_graph(graph)
        print("Generating live tracking dashboard...")
        html = generate_dashboard(task_graph, graph)
        OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
        (OUTPUT_DIR / "IMPLEMENTATION-TRACKER.html").write_text(html)
        print(f"  Saved to docs/swarm-output/IMPLEMENTATION-TRACKER.html")

    elif cmd == "status":
        task_file = OUTPUT_DIR / "atomic-task-graph.json"
        if not task_file.exists():
            print("No task graph found. Run: python TASK-GRAPH-ENGINE.py tasks")
            sys.exit(1)
        task_graph = json.loads(task_file.read_text())
        total = sum(len(p["tasks"]) for p in task_graph["phases"])
        completed = sum(1 for p in task_graph["phases"] for t in p["tasks"] if t["status"] == "completed")
        in_progress = sum(1 for p in task_graph["phases"] for t in p["tasks"] if t["status"] == "in_progress")
        print(f"HYPE Implementation Status")
        print(f"  Total: {total} | Completed: {completed} | In Progress: {in_progress} | Pending: {total - completed - in_progress}")
        for phase in task_graph["phases"]:
            phase_done = sum(1 for t in phase["tasks"] if t["status"] == "completed")
            phase_total = len(phase["tasks"])
            pct = round(phase_done / phase_total * 100) if phase_total > 0 else 0
            print(f"  {phase['name']}: {phase_done}/{phase_total} ({pct}%)")

    else:
        print(f"Unknown command: {cmd}")
        sys.exit(1)

if __name__ == "__main__":
    main()
