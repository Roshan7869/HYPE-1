# HYPE Marketplace - Quick Start Guide

## Overview
Complete ecommerce frontend for a sneaker/collectibles auction marketplace. All pages fully implemented with responsive design, smooth animations, and a luxury design aesthetic.

---

## Getting Started

### Installation
```bash
cd hype-next
npm install
# or
pnpm install
# or
yarn install
```

### Run Development Server
```bash
npm run dev
# The app will be available at http://localhost:3000
```

### Build for Production
```bash
npm run build
npm start
```

---

## Key Features at a Glance

### For Buyers
- **Browse & Search**: Shop page with advanced filters (category, brand, price, size, condition)
- **Product Details**: Comprehensive auction and product detail pages with image galleries
- **Live Bidding**: Real-time auction details with bid history and market data
- **Shopping Cart**: Add items to cart with quantity control
- **Checkout**: Multi-step checkout with address selection and payment methods
- **Order Tracking**: View order status and details
- **Wishlist**: Save favorite items
- **My Bids**: Track active bids, won auctions, and bid history

### For Sellers
- **Dashboard**: Overview of orders, earnings, and listings
- **Analytics**: Sales trends, top listings, conversion funnel
- **Payouts**: Track earnings and payout history
- **Listings Management**: View, edit, pause, or delete listings
- **Listing Creation**: Step-by-step wizard to add new items

---

## Navigation Structure

### Main Routes
- `/` - Homepage
- `/shop` - Browse all products with filtering
- `/live-auctions` - View all live auction listings
- `/live-auctions/[slug]` - Auction detail page
- `/shop/[slug]` - Product detail page (buy now)

### Buyer Account
- `/account/profile` - Account settings
- `/account/orders` - My Orders
- `/account/bids` - My Bids and auction history
- `/account/wishlist` - Saved items

### Shopping
- `/cart` - Shopping cart
- `/checkout` - Checkout flow
- `/order/[id]` - Order confirmation

### Seller Dashboard
- `/dashboard` - Redirect to orders
- `/dashboard/orders` - Manage seller orders
- `/dashboard/analytics` - Sales analytics
- `/dashboard/payouts` - Earnings and payouts
- `/dashboard/listings` - Manage listings
- `/dashboard/listings/new` - Create new listing

---

## UI Highlights

### Design System
- **Colors**: Cream (#faf6f0), Sand (#d8ccba), Ink (#0c0b0a), Gold (#c9a25e)
- **Typography**: Hanken Grotesk (single font family)
- **Layout**: Mobile-first, responsive to all screen sizes
- **Animation**: Smooth transitions using Framer Motion

### Key UI Components
- **Navigation Bar**
  - Unified Account button (replaces separate Login/Signup)
  - Search trigger with autocomplete
  - Cart and Wishlist icons with badges
  
- **Mobile Tab Bar** (bottom navigation on mobile)
  - Home, Shop, Bid, Saved, You
  - Changes for sellers (Dashboard replaces Bid)

- **Filters Panel**
  - Desktop: Fixed sidebar
  - Mobile: Slide-out drawer with smooth animations

- **Product Cards**
  - Grid or list view toggle
  - Quick view modal
  - Wishlist toggle
  - Real-time pricing

---

## Data & State Management

### Mock Data
- Products and auctions are in `/lib/mock-data.ts`
- Cart items stored in component state (can be persisted to localStorage)
- Wishlist items fetched from `/api/wishlist` (mock endpoint)
- Search history stored in localStorage

### Hooks
```typescript
// Get current user session
const { user, isAuthenticated, isLoading } = useSession();

// Track wishlist status
const { isSaved, isLoading } = useWishlistStatus(productId);

// Handle cart and wishlist actions
const { toggleWishlist, addToCart, isCartLoading } = useCardActions(product, isSaved);

// Real-time auction updates
const socket = useAuctionSocket({ slug, initialBid, initialEndsIn, minIncrement });
```

---

## Component Structure

### Layout Components
- `SiteHeader` - Main navigation bar
- `MobileTabBar` - Bottom navigation for mobile
- `Footer` - Footer with links
- `Breadcrumb` - Navigation breadcrumbs

### Shop Components
- `ShopView` - Main shop grid with filtering
- `FiltersSidebar` - Filter options
- `ProductCardV2` - Product card component
- `QuickView` - Modal for quick product preview

### Auction Components
- `AuctionDetail` - Main auction detail view
- `ProxyBidPanel` - Bidding interface
- `PriceHistoryChart` - Price trend chart
- `ComparableSales` - Market comparison
- `BidHistory` - Bid timeline

### Account Components
- `AccountShell` - Account page wrapper
- Bids, Orders, Wishlist, Profile pages

### Dashboard Components
- Analytics, Payouts, Orders, Listings pages
- Charts using Recharts

---

## Customization

### Add New Product
1. Edit `/lib/mock-data.ts`
2. Add item to `AUCTIONS` array with required fields:
   ```typescript
   {
     id: "unique-id",
     name: "Product Name",
     brand: "Brand",
     category: "Category",
     image: "emoji",
     imageUrl: "url",
     currentBid: 10000,
     lastSale: 9500,
     retail: 15000,
     // ... other fields
   }
   ```

### Change Colors
1. Edit `/src/app/globals.css` (CSS variables)
2. Or update Tailwind config in `tailwind.config.ts`

### Modify Navigation
- Edit `/lib/constants.ts` for nav links
- Update `/src/components/layout/site-header.tsx` for header structure
- Update `/src/components/layout/mobile-tab-bar.tsx` for mobile tabs

### Add New Pages
1. Create new route folder: `src/app/new-page/`
2. Create `page.tsx` in the folder
3. Add SiteHeader, Footer, and your content

---

## Styling Guide

### Tailwind Classes
```tsx
// Spacing (4px base)
<div className="p-4 m-2 gap-6">

// Responsive
<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

// Colors (use design tokens)
<div className="bg-cream-2 text-ink border-line">

// Typography
<h1 className="font-disp text-display font-extrabold">
<p className="font-body text-base text-muted">

// Animations
<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
```

---

## Common Tasks

### Show a Toast Notification
```typescript
const toast = useToast();
toast("Item added to cart!", "success");
toast("Error occurred", "error");
```

### Format Currency
```typescript
import { formatINR } from "@/lib/utils";
const price = formatINR(25000); // "₹25,000"
```

### Use SWR for Data Fetching
```typescript
import useSWR from "swr";
const { data, mutate } = useSWR("/api/endpoint", fetcher);
```

### Add Loading State
```typescript
import { SkeletonList } from "@/components/motion/skeleton-list";
<SkeletonList count={5} delay={500} />
```

---

## Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Android)

---

## Performance Tips
1. Images use responsive sizing with proper aspect ratios
2. Components are code-split with dynamic imports
3. Animations use GPU acceleration
4. Skeleton loaders improve perceived performance
5. SWR caches data automatically

---

## Troubleshooting

### Page Not Loading
- Check if dev server is running: `npm run dev`
- Clear browser cache: Ctrl+Shift+Delete
- Check console for errors: F12 → Console

### Styling Issues
- Ensure Tailwind classes are valid
- Check design tokens in `globals.css`
- Run `npm run build` to compile CSS

### Data Not Updating
- Check `/lib/mock-data.ts` for data
- Verify API endpoints in hooks
- Check browser console for errors

---

## Deployment

### To Vercel
```bash
git push origin main
# Auto-deploys on git push (if connected to Vercel)
```

### Manual Deployment
```bash
npm run build
npm start
# Or deploy the `.next` folder to your hosting
```

---

## Project Statistics
- **80+ Components** across layout, shop, auction, account, dashboard
- **45+ Pages** covering full user and seller journeys
- **Design System** with colors, typography, spacing
- **Mobile-Optimized** with bottom nav and responsive layouts
- **Animations** throughout with Framer Motion
- **TypeScript** for type safety
- **Accessibility** with semantic HTML and ARIA labels

---

## Support Files
- `IMPLEMENTATION_SUMMARY.md` - Detailed feature breakdown
- `QUICK_START.md` - This file
- `.env.example` - Environment variables template (if added)

---

## Next Steps
1. Review `/lib/mock-data.ts` to understand data structure
2. Check component stories in `/src/components/`
3. Explore hooks in `/src/hooks/`
4. Read implementation summary for detailed feature info
5. Start the dev server and explore the UI

Happy building! 🚀
