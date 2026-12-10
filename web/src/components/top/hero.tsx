import Image from "next/image";
import { Container } from "@/components/layouts/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site.config";
import { BillsLink } from "@/features/bills/client/components/bills-link";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-background">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[76%] md:inset-y-0 md:left-auto md:h-full md:w-[90%] md:max-w-[1240px]">
        <Image
          src="/koriyama/kaiseizan.jpg"
          alt=""
          fill
          priority
          sizes="(min-width: 1400px) 1240px, (min-width: 700px) 90vw, 100vw"
          className="object-cover object-[65%_56%]"
        />
        <div className="absolute inset-0 bg-linear-to-b from-background via-background/85 via-37% to-transparent to-82% md:bg-linear-to-r md:via-background/95 md:via-31% md:to-68%" />
      </div>
      <Container className="flex min-h-[29rem] items-start py-10 md:min-h-[27rem] md:items-center md:py-14">
        <div>
          <p className="text-sm font-bold text-primary">
            {siteConfig.councilName}の提出議案
          </p>
          <h1 className="mt-3 text-4xl leading-tight font-bold md:text-5xl">
            {siteConfig.councilName}で
            <br />
            何が話し合われる？
          </h1>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            市の予算や条例の案を、やさしい言葉で。気になる議案と市の公式資料を確認できます。
          </p>
          <Button
            asChild
            size="lg"
            className="mt-5 h-auto min-h-10 max-w-full rounded-md border-primary bg-none bg-primary px-3 py-2 whitespace-normal text-primary-foreground sm:px-6"
          >
            <BillsLink>
              議案を探す <span aria-hidden="true">↓</span>
            </BillsLink>
          </Button>
        </div>
      </Container>
    </section>
  );
}
