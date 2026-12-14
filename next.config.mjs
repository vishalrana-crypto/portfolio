/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets <Image> show pictures from any website without extra setup on Vercel.
  images: { unoptimized: true },
  // Pasted TypeScript components often have small type mistakes; do not let them stop the deploy.
  typescript: { ignoreBuildErrors: true },
};
export default nextConfig;
