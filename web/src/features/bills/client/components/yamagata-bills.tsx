"use client";

import { useId, useState } from "react";
import { Container } from "@/components/layouts/container";
import data from "../../shared/yamagata-bills.json";

const labels = {
  passed: "可決",
  recognized: "認定",
  both: "可決・認定",
  consent: "同意",
} as const;

type Result = keyof typeof labels;

function normalize(text: string) {
  return text.normalize("NFKC").trim().toLocaleLowerCase("ja");
}

const bills = data.bills.map((bill) => ({
  ...bill,
  result: bill.result as Result,
  numberLabel: `議第${bill.number}号`,
  searchText: normalize(
    `議第${bill.number}号 ${bill.title} ${bill.headline} ${bill.summary}`
  ),
}));

export function YamagataBills() {
  const queryId = useId();
  const resultId = useId();
  const [query, setQuery] = useState("");
  const [result, setResult] = useState("");
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const filtered = bills.filter((bill) =>
    (!result || bill.result === result) &&
    words.every((word) => bill.searchText.includes(word))
  );

  return (
    <Container className="py-12">
      <section id="bills" aria-labelledby="session-heading">
        <h2 id="session-heading" className="text-2xl font-bold">令和8年9月定例会</h2>
        <p className="mt-1 text-sm">2026年9月3日〜9月25日</p>
        <div role="search" className="mt-6 flex flex-wrap gap-3">
          <div className="grid min-w-0 flex-[3_1_10rem] gap-1">
            <label htmlFor={queryId} className="text-sm font-bold">議案を検索</label>
            <input id={queryId} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="キーワード・議案番号" className="min-w-0 rounded-md border bg-card p-2" />
          </div>
          <div className="grid min-w-0 flex-[1_1_7rem] gap-1">
            <label htmlFor={resultId} className="text-sm font-bold">議決結果</label>
            <select id={resultId} value={result} onChange={(event) => setResult(event.target.value)} className="min-w-0 rounded-md border bg-card p-2">
              <option value="">すべて</option>
              {Object.entries(labels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </div>
        </div>
        <p role="status" className="my-3 text-sm">{filtered.length}件の議案</p>
        {filtered.length ? (
          <ul className="divide-y border-y bg-card">
            {filtered.map((bill) => (
              <li id={`bill-${bill.number}`} key={bill.number} data-result={bill.result}>
                <article className="px-4 py-4 sm:px-5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-mirai-text-secondary">
                    <span>{bill.numberLabel}</span>
                    <span className="rounded bg-mirai-gradient px-2 py-0.5 font-bold text-primary">
                      {labels[bill.result]}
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
                      正式名称・出典
                    </summary>
                    <div className="mt-1 space-y-1.5 pl-4">
                      <p>{bill.title}</p>
                      <p><time dateTime={bill.date}>9月{Number(bill.date.slice(-2))}日</time>議決</p>
                      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-primary underline">
                        {bill.references.map((source) => (
                          <li key={source.url}><a href={source.url}>{source.label} ↗</a></li>
                        ))}
                        <li><a href={data.sources[0].url}>議決結果 ↗</a></li>
                      </ul>
                    </div>
                  </details>
                </article>
              </li>
            ))}
          </ul>
        ) : <p>該当する議案がありません。検索語や議決結果を変更してください。</p>}
      </section>
      <section id="sources" className="mt-12" aria-labelledby="sources-heading">
        <h2 id="sources-heading" className="text-lg font-bold">公式資料</h2>
        <p className="mt-1 text-sm">議案の内容は山形市の公表資料をもとに要約しています。</p>
        <ul className="mt-2 space-y-1 text-primary underline">
          {data.sources.map((source) => (
            <li key={source.url}><a href={source.url}>{source.label} ↗</a></li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
