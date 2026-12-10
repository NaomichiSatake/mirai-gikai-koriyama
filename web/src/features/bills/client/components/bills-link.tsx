"use client";

import type { ComponentProps, MouseEvent } from "react";

type BillsLinkProps = Omit<ComponentProps<"a">, "href" | "onClick">;

export function BillsLink(props: BillsLinkProps) {
  function scrollToBills(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey
    ) {
      return;
    }

    const bills = document.getElementById("bills");
    if (!bills) return;

    event.preventDefault();
    bills.focus({ preventScroll: true });
    bills.scrollIntoView();
  }

  // biome-ignore lint/a11y/useValidAnchor: The href navigates to a real section without JavaScript and with modified clicks.
  return <a {...props} href="#bills" onClick={scrollToBills} />;
}
