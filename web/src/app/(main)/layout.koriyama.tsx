import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/layouts/container";
import { Footer } from "@/components/layouts/footer/footer";
import { siteConfig } from "@/config/site.config";
import { BillsLink } from "@/features/bills/client/components/bills-link";
import { TextSizeSelect } from "@/lib/text-size/text-size-select";

export default function MainGroupLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <BillsLink className="sr-only focus:not-sr-only">
        議案一覧へ移動
      </BillsLink>
      <header className="border-b border-border bg-card">
        <Container className="flex min-h-16 flex-wrap items-center justify-between gap-x-5 gap-y-2 py-2">
          <Link
            href="/"
            className="flex max-w-full items-center gap-2 text-sm font-bold sm:text-base"
          >
            <Image
              src="/koriyama/site-icon.png"
              width={32}
              height={32}
              alt=""
            />
            {siteConfig.siteName}
          </Link>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <TextSizeSelect />
            <nav
              aria-label="メインメニュー"
              className="flex flex-wrap gap-3 text-sm font-bold text-primary"
            >
              <BillsLink>議案一覧</BillsLink>
              <a href="#sources">出典</a>
            </nav>
          </div>
        </Container>
      </header>
      <main>{children}</main>
      <Footer />
    </>
  );
}
