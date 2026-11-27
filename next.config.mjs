/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/Domovy-website',
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
  experimental: { globalNotFound: true },
};

export default nextConfig;
