import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Pin the root here, or Next picks a parent lockfile and watches the whole workspace.
  turbopack: { root: __dirname },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 640, 768, 1024, 1280],
    minimumCacheTTL: 31536000,
  },
};

export default nextConfig;
