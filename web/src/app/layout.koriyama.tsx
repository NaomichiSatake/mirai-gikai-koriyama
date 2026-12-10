import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site.config";
import { TextSizeScaleInitializer } from "@/lib/text-size/initializer";
import "./globals.css";

const publicUrl =
  process.env.NEXT_PUBLIC_WEB_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);

export const metadata: Metadata = {
  ...(publicUrl && { metadataBase: new URL(publicUrl) }),
  title: siteConfig.siteName,
  description: siteConfig.siteDescription,
  icons: { icon: "/koriyama/site-icon.png", apple: "/koriyama/site-icon.png" },
  manifest: "/koriyama/manifest.webmanifest",
  openGraph: {
    siteName: siteConfig.siteName,
    ...(publicUrl && {
      images: [
        {
          url: "/koriyama/kaiseizan.jpg",
          width: 2448,
          height: 1836,
          alt: "開成山公園の五十鈴湖",
        },
      ],
    }),
  },
};

export const viewport: Viewport = { themeColor: "#f8f5ee" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body className="antialiased">
        <TextSizeScaleInitializer />
        {children}
      </body>
    </html>
  );
}
