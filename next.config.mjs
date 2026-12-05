/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  // Keep `next dev` isolated from `next build`; sharing `.next` can corrupt the
  // React Client Manifest when a production build runs while Preview is open.
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  images: {
    qualities: [70, 75],
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
  async redirects() {
    return [{ source: '/founders', destination: '/#founders', permanent: false }];
  },
};
export default nextConfig;
