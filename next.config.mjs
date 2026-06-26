/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.estre.in",
        pathname: "/cdn/shop/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.hjh-office.co.uk",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;