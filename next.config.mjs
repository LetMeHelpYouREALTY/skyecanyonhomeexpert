/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/community-living/amenities',
        destination: '/community/amenities',
        permanent: true,
      },
    ]
  },
}

export default nextConfig

