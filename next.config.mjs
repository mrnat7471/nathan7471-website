/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      'i.imgur.com',
      'kartify-assets-prod.s3.eu-west-2.amazonaws.com',
      'checkalytics.com',
      'external-content.duckduckgo.com',
    ].map((hostname) => ({ protocol: 'https', hostname })),
  },
  typescript: {
    ignoreBuildErrors: true,
  }
};

export default nextConfig;
