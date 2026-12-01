import type { NextConfig } from "next";

// Site 100 % statique (dossier out/), déployable tel quel sur Netlify.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
