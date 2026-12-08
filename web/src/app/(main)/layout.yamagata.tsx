import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/layouts/container";
import { Footer } from "@/components/layouts/footer/footer";
import { siteConfig } from "@/config/site.config";

export default function MainGroupLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#bills" className="sr-only focus:not-sr-only">議案一覧へ移動</a>
      <header className="border-b border-border bg-card">
        <Container className="flex min-h-16 items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2 text-sm font-bold sm:text-base">
            <Image src="/yamagata/icon.png" width={32} height={32} alt="" />
            {siteConfig.siteName}
          </Link>
          <nav aria-label="メインメニュー" className="flex gap-3 text-sm font-bold text-primary">
            <a href="#bills">議案一覧</a><a href="#sources">出典</a>
          </nav>
        </Container>
      </header>
      <main>{children}</main>
      <Footer />
    </>
  );
}
