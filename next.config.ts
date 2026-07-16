import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Produces static files in `out/` for Cloudflare Pages.
  output: "export",
  reactCompiler: true,
};

export default nextConfig;
