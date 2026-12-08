import type { NextConfig } from "next";

const sourceRepository = process.env.NEXT_PUBLIC_SOURCE_REPOSITORY;
if (process.env.VERCEL_ENV === "production" && !sourceRepository) {
  throw new Error("山形市版の公開ソースリポジトリを NEXT_PUBLIC_SOURCE_REPOSITORY に設定してください。");
}

const nextConfig: NextConfig = {
  // 山形市β版は、議案閲覧に必要なルートだけを静的に配信する。
  pageExtensions: ["yamagata.tsx"],
  output: "export",
  turbopack: { resolveExtensions: [".yamagata.tsx", ".tsx", ".ts", ".jsx", ".js", ".mjs", ".json"] },
  images: { unoptimized: true },
  typescript: { tsconfigPath: "tsconfig.yamagata.json" },
};

export default nextConfig;
