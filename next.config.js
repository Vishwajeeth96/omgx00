/** @type {import("next").NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["*.vercel.run"],
  reactStrictMode: true,
  transpilePackages: ["three"],
};

module.exports = nextConfig;
