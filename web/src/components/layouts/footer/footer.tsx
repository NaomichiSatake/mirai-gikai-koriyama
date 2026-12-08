import { Container } from "@/components/layouts/container";
import { siteConfig } from "@/config/site.config";

export function Footer() {
  return (
    <footer className="border-t border-border bg-mirai-gradient py-7 text-sm">
      <Container>
        <p>山形市・山形市議会の非公式サイトです。</p>
        <p>これは政党チームみらいが運営しているものではありません</p>
        <nav aria-label="主要リンク" className="mt-3 flex flex-wrap gap-4 text-primary underline">
          {siteConfig.sourceRepository && (
            <a href={siteConfig.sourceRepository}>このサイトのソースコード</a>
          )}
          <a href="https://gikai.team-mir.ai/">本家のみらい議会</a>
        </nav>
      </Container>
    </footer>
  );
}
