import type { NextConfig } from "next";

const isDevelopment = process.env.NODE_ENV === 'development';
const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  images: {
    remotePatterns: [
      {
        protocol: isDevelopment ? 'http' : 'https',
        hostname: isDevelopment ? 'localhost' : 'your-strapi-domain.com',
        port: isDevelopment ? '1337' : '',
        pathname: '/uploads/**',
      },
    ],
    unoptimized: true
  },
};

export default nextConfig;
