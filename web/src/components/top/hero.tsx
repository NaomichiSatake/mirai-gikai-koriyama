import Image from "next/image";
import { Container } from "@/components/layouts/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site.config";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-background">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[76%] md:inset-y-0 md:left-auto md:h-full md:w-[90%] md:max-w-[1240px]">
        <Image
          src="/yamagata/hero-stipple.jpg"
          alt=""
          fill
          priority
          sizes="(min-width: 1400px) 1240px, (min-width: 700px) 90vw, 100vw"
          className="object-cover object-[88%_100%] opacity-85 md:object-bottom"
        />
        <div className="absolute inset-0 bg-linear-to-b from-background via-background/30 via-36% to-transparent to-72% md:bg-linear-to-r md:via-background/50 md:via-25% md:to-53%" />
      </div>
      <Container className="flex min-h-[29rem] items-start py-10 md:min-h-[27rem] md:items-center md:py-14">
        <div>
          <p className="text-sm font-bold text-primary">
            {siteConfig.councilName}の議案・議決結果
          </p>
          <h1 className="mt-3 text-4xl leading-tight font-bold md:text-5xl">
            {siteConfig.councilName}で
            <br />
            何が決まった？
          </h1>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            議案名や議案番号から探して、議決結果と市の公式資料を確認できます。
          </p>
          <Button
            asChild
            size="lg"
            className="mt-5 h-auto min-h-10 max-w-full rounded-md border-primary bg-none bg-primary px-3 py-2 whitespace-normal text-primary-foreground sm:px-6"
          >
            <a href="#bills">
              議案を探す <span aria-hidden="true">↓</span>
            </a>
          </Button>
        </div>
      </Container>
    </section>
  );
}
