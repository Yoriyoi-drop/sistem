/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  serverExternalPackages: ['pg', 'redis'],
  reactStrictMode: true,
  images: {
    domains: ['localhost', '127.0.0.1'],
  },
};

module.exports = nextConfig;