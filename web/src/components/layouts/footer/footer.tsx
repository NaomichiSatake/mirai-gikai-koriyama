import { Container } from "@/components/layouts/container";
import { siteConfig } from "@/config/site.config";

export function Footer() {
  return (
    <footer className="border-t border-border bg-mirai-gradient py-7 text-sm">
      <Container>
        <p>郡山市・郡山市議会の非公式サイトです。</p>
        <p>これは政党チームみらいが運営しているものではありません</p>
        <p className="mt-2">
          背景写真は
          <a
            className="text-primary underline"
            href="https://commons.wikimedia.org/wiki/File:%E9%96%8B%E6%88%90%E5%B1%B1%E5%85%AC%E5%9C%92_%E4%BA%94%E5%8D%81%E9%88%B4%E6%B9%96_%E6%A1%9C%E3%81%AE%E5%AD%A3%E7%AF%80.jpg"
          >
            Sugikats「開成山公園 五十鈴湖 桜の季節」
          </a>
          （
          <a
            className="text-primary underline"
            href="https://creativecommons.org/licenses/by-sa/4.0/"
          >
            CC BY-SA 4.0
          </a>
          、表示時にトリミング）。
        </p>
        <nav
          aria-label="主要リンク"
          className="mt-3 flex flex-wrap gap-4 text-primary underline"
        >
          {siteConfig.sourceRepository && (
            <a href={siteConfig.sourceRepository}>このサイトのソースコード</a>
          )}
          <a href="https://gikai.team-mir.ai/">本家のみらい議会</a>
        </nav>
      </Container>
    </footer>
  );
}
