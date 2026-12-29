import type { NextConfig } from "next";

const isGithubActions = process.env.GITHUB_ACTIONS === "true";

const basePath = isGithubActions ? "/caromarchioni" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  assetPrefix: basePath ? basePath + "/" : undefined,
};

export default nextConfig;
