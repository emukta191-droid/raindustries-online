/** Static export: `npm run build` writes a ready-to-host site into /out */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
