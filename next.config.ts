import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    qualities: [90],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 420, 640, 750, 828, 1080],
    imageSizes: [64, 96, 128, 256, 320, 340, 400],
    minimumCacheTTL: 86400,
  },
};

export default nextConfig;
