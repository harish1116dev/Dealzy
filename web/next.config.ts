import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'img.clerk.com',
      },
    ],
  },
  // Allow mobile devices on local network to securely pull the Javascript bundles
  allowedDevOrigins: ['10.104.102.238'],
  // Allows Next.js 16 Turbopack to safely bypass the next-pwa custom webpack hook warning
  turbopack: {}
};

export default nextConfig;
