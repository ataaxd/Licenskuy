/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      // Alias aktivasi yang dipakai XPI ke handler aktivasi Vercel.
      { source: '/v1/license/activate', destination: '/api/license/activate' },
    ];
  },
};

module.exports = nextConfig;
