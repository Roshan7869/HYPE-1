/**
 * Brand profiles — 1stDibs "Shop by Creator" pattern.
 *
 * Each brand gets a dedicated page at /brands/[slug] with a story, country,
 * founded year, and all lots from that brand.
 */

export interface Brand {
  slug: string;
  name: string;
  description: string;
  foundedYear: number;
  country: string;
  category: string;
  imageUrl?: string;
}

export const BRANDS: Brand[] = [
  {
    slug: "rolex",
    name: "Rolex",
    description:
      "Founded in London in 1905, Rolex is the world's most recognized luxury watch brand. The Submariner, Datejust, and Daytona are benchmarks of horological excellence. Every Rolex is built in-house and tested to COSC chronometer standards.",
    foundedYear: 1905,
    country: "Switzerland",
    category: "Watches",
  },
  {
    slug: "patek-philippe",
    name: "Patek Philippe",
    description:
      "Geneva's most prestigious watchmaker since 1839. The Nautilus, Calatrava, and Grand Complications represent the pinnacle of haute horlogerie. Patek Philippe watches are widely considered the finest in the world.",
    foundedYear: 1839,
    country: "Switzerland",
    category: "Watches",
  },
  {
    slug: "audemars-piguet",
    name: "Audemars Piguet",
    description:
      "Founded in 1875 in Le Brassus, AP is renowned for the Royal Oak — the first luxury sports watch in steel. Independently owned and family-run, AP produces some of the most sought-after timepieces in the world.",
    foundedYear: 1875,
    country: "Switzerland",
    category: "Watches",
  },
  {
    slug: "omega",
    name: "Omega",
    description:
      "The Speedmaster was worn on the Moon. The Seamaster has been in every James Bond film since 1995. Omega combines heritage, precision, and accessibility in a way no other Swiss brand can match.",
    foundedYear: 1848,
    country: "Switzerland",
    category: "Watches",
  },
  {
    slug: "hermes",
    name: "Hermès",
    description:
      "Paris, 1837. The Birkin and Kelly bags are the most coveted leather goods in the world. Each bag is hand-stitched by a single artisan in Hermès ateliers. Wait lists span years; resale values exceed retail.",
    foundedYear: 1837,
    country: "France",
    category: "Bags",
  },
  {
    slug: "chanel",
    name: "Chanel",
    description:
      "Coco Chanel's vision of timeless elegance lives on in the Classic Flap, Boy Bag, and 2.55. Quilted caviar leather and gold hardware make Chanel bags some of the best investments in luxury fashion.",
    foundedYear: 1910,
    country: "France",
    category: "Bags",
  },
  {
    slug: "louis-vuitton",
    name: "Louis Vuitton",
    description:
      "Founded in 1854 as a trunk-maker, LV is now the world's most valuable luxury brand. The Monogram canvas, Neverfull, and Speedy are icons of accessible luxury. Part of LVMH, the largest luxury group in the world.",
    foundedYear: 1854,
    country: "France",
    category: "Bags",
  },
  {
    slug: "jordan",
    name: "Jordan",
    description:
      "Air Jordan 1 launched in 1985 and changed sneakers forever. The Jordan brand generates over $5B annually for Nike. The Mocha, Bred, and Chicago colorways are among the most valuable sneakers ever produced.",
    foundedYear: 1985,
    country: "United States",
    category: "Sneakers",
  },
  {
    slug: "nike",
    name: "Nike",
    description:
      "The swoosh. Founded in 1964 as Blue Ribbon Sports. Nike's Dunk, Air Force 1, and Air Max lines define sneaker culture. Travis Scott, Off-White, and Sacai collaborations routinely sell out in seconds.",
    foundedYear: 1964,
    country: "United States",
    category: "Sneakers",
  },
  {
    slug: "banksy",
    name: "Banksy",
    description:
      "The world's most famous anonymous artist. Banksy's screen prints — Girl with Balloon, Love is in the Air, Devolved Parliament — have broken auction records. Pest Control is the only official authentication body.",
    foundedYear: 1992,
    country: "United Kingdom",
    category: "Art",
  },
  {
    slug: "cartier",
    name: "Cartier",
    description:
      "The jeweler of kings. Founded in Paris in 1847. The Panthère, Love, and Juste un Clou collections are icons of fine jewelry. Cartier also produces the Tank, Santos, and Pasha watch lines.",
    foundedYear: 1847,
    country: "France",
    category: "Jewelry",
  },
];

/** Get a brand by slug. Returns undefined if not found. */
export function getBrandBySlug(slug: string): Brand | undefined {
  return BRANDS.find((b) => b.slug === slug);
}

/** Get all brand slugs (for generateStaticParams). */
export function getAllBrandSlugs(): string[] {
  return BRANDS.map((b) => b.slug);
}
