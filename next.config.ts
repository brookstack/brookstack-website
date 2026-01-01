import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',      // Enables static export
  images: {
    unoptimized: true,   // Required: cPanel can't process images on the fly like Vercel can
  },
  // Optional: if your site is in a subfolder like yourdomain.com/web
  // basePath: '/web', 
};

export default nextConfig;