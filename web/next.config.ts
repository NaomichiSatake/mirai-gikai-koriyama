import type { NextConfig } from "next";

const sourceRepository = process.env.NEXT_PUBLIC_SOURCE_REPOSITORY;
if (process.env.VERCEL_ENV === "production" && !sourceRepository) {
  throw new Error("郡山市版の公開ソースリポジトリを NEXT_PUBLIC_SOURCE_REPOSITORY に設定してください。");
}

const nextConfig: NextConfig = {
  // 郡山市β版は、議案閲覧に必要なルートだけを静的に配信する。
  pageExtensions: ["koriyama.tsx"],
  output: "export",
  turbopack: { resolveExtensions: [".koriyama.tsx", ".tsx", ".ts", ".jsx", ".js", ".mjs", ".json"] },
  images: { unoptimized: true },
  typescript: { tsconfigPath: "tsconfig.koriyama.json" },
};

export default nextConfig;
