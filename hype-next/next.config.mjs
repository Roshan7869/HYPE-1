/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["framer-motion"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async rewrites() {
    return [
      { source: "/auctions", destination: "/live-auctions" },
      { source: "/auctions/:slug", destination: "/live-auctions/:slug" },
    ];
  },
};

export default nextConfig;