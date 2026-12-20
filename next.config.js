/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compiler: {
    styledComponents: true,
  },
  images: {
    unoptimized: false,
  },
  // App / Universal Link files must be served as JSON, without redirects.
  async headers() {
    return [
      {
        source: '/.well-known/:file(apple-app-site-association|assetlinks.json)',
        headers: [{ key: 'Content-Type', value: 'application/json' }],
      },
    ];
  },
}

module.exports = nextConfig
