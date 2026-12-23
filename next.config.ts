import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The admin page shrinks photos to 1600px first, which can still pass the 1 MB default.
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  images: {
    remotePatterns: [
      new URL("https://dapetsa.com/wp-content/uploads/**"),
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com", pathname: "/galeria/**" },
    ],
  },
};

export default nextConfig;
