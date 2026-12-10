"use client";

import { useId, useState } from "react";
import { Container } from "@/components/layouts/container";
import data from "../../shared/koriyama-bills.json";

function normalize(text: string) {
  return text.normalize("NFKC").trim().toLocaleLowerCase("ja");
}

const bills = data.bills.map((bill) => ({
  ...bill,
  numberLabel: `議案第${bill.number}号`,
  searchText: normalize(
    `議案第${bill.number}号 議第${bill.number}号 ${bill.category} ${bill.title} ${bill.headline} ${bill.summary}`
  ),
}));

export function KoriyamaBills() {
  const queryId = useId();
  const categoryId = useId();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const filtered = bills.filter(
    (bill) =>
      (!category || bill.category === category) &&
      words.every((word) => bill.searchText.includes(word))
  );

  return (
    <Container className="py-12">
      <section id="bills" aria-labelledby="session-heading">
        <h2 id="session-heading" className="text-2xl font-bold">
          令和8年12月定例会
        </h2>
        <p className="mt-1 text-sm">2026年11月27日〜12月14日（会期予定）</p>
        <p className="mt-2 text-sm">
          市長提出議案のうち主なものを掲載しています。資料確認日 2026年12月10日
        </p>
        <div role="search" className="mt-6 flex flex-wrap gap-3">
          <div className="grid min-w-0 flex-[3_1_10rem] gap-1">
            <label htmlFor={queryId} className="text-sm font-bold">
              議案を検索
            </label>
            <input
              id={queryId}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="キーワード・議案番号"
              className="min-w-0 rounded-md border bg-card p-2"
            />
          </div>
          <div className="grid min-w-0 flex-[1_1_7rem] gap-1">
            <label htmlFor={categoryId} className="text-sm font-bold">
              議案の種類
            </label>
            <select
              id={categoryId}
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="min-w-0 rounded-md border bg-card p-2"
            >
              <option value="">すべて</option>
              <option value="予算">予算</option>
              <option value="条例">条例</option>
            </select>
          </div>
        </div>
        <p role="status" className="my-3 text-sm">
          {filtered.length}件の議案
        </p>
        {filtered.length ? (
          <ul className="divide-y border-y bg-card">
            {filtered.map((bill) => (
              <li id={`bill-${bill.number}`} key={bill.number}>
                <article className="px-4 py-4 sm:px-5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-mirai-text-secondary">
                    <span>{bill.numberLabel}</span>
                    <span className="rounded bg-mirai-gradient px-2 py-0.5 font-bold text-primary">
                      {bill.category}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base leading-snug font-bold sm:text-lg">
                    {bill.headline}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-mirai-text-secondary">
                    {bill.summary}
                  </p>
                  <details className="mt-2 text-sm">
                    <summary className="w-fit cursor-pointer text-primary">
                      正式名称と公式資料
                    </summary>
                    <div className="mt-1 space-y-1.5 pl-4">
                      <p>{bill.title}</p>
                      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-primary underline">
                        {bill.references.map((source) => (
                          <li key={source.url}>
                            <a href={source.url}>{source.label} ↗</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </details>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <p>
            該当する議案がありません。検索語や議案の種類を変更してください。
          </p>
        )}
      </section>
      <section id="sources" className="mt-12" aria-labelledby="sources-heading">
        <h2 id="sources-heading" className="text-lg font-bold">
          公式資料
        </h2>
        <p className="mt-1 text-sm">
          議案の内容は郡山市が公表した議案資料をもとに要約しています。
        </p>
        <ul className="mt-2 space-y-1 text-primary underline">
          {data.sources.map((source) => (
            <li key={source.url}>
              <a href={source.url}>{source.label} ↗</a>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
