/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  output: 'export',
  compiler: {
    removeConsole: process.env.NODE_ENV !== "development",
  },
  images: {
    unoptimized: true,
  },
  trailingSlash: false,
  distDir: 'out',
  skipTrailingSlashRedirect: true,
};

export default nextConfig;
