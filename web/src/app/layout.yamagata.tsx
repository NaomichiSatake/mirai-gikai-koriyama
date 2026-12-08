import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site.config";
import { TextSizeScaleInitializer } from "@/lib/text-size/initializer";
import "./globals.css";

const publicUrl = process.env.NEXT_PUBLIC_WEB_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);

export const metadata: Metadata = {
  ...(publicUrl && { metadataBase: new URL(publicUrl) }),
  title: siteConfig.siteName,
  description: siteConfig.siteDescription,
  icons: { icon: "/yamagata/icon.png", apple: "/yamagata/icon.png" },
  manifest: "/yamagata/manifest.webmanifest",
  openGraph: {
    siteName: siteConfig.siteName,
    images: [{ url: "/yamagata/ogp.jpg", width: 1200, height: 630 }],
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
