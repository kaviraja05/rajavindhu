/** @type {import('next').NextConfig} */
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const nextConfig = {
  reactStrictMode: false,
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${API_URL}/api/:path*`
      },
      // Support legacy .html URLs 1:1 alongside clean Next.js routes
      { source: '/index.html', destination: '/' },
      { source: '/:page.html', destination: '/:page' },
      { source: '/Admin/:page.html', destination: '/Admin/:page' }
    ];
  }
};

export default nextConfig;
