/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Allow Next/Image to serve local cake photos from /public/cakes/
    unoptimized: false,
  },
};
export default nextConfig;
