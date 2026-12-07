import type { NextConfig } from "next";

// Set NEXT_PUBLIC_BASE_PATH="/repo-name" only if the site lives at
// username.github.io/repo-name. Leave it empty for username.github.io or a custom domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  ...(basePath ? { basePath } : {}),
};

export default config;
