"use client";

import { useEffect, useId, useState } from "react";
import { Container } from "@/components/layouts/container";
import sessionData from "../../shared/koriyama-bills.json";

function normalize(text: string) {
  return text.normalize("NFKC").trim().toLocaleLowerCase("ja");
}

const sessions = sessionData.map((session) => ({
  ...session,
  categories: [...new Set(session.bills.map((bill) => bill.category))],
  bills: session.bills.map((bill) => {
    const isCouncilBill = "kind" in bill && bill.kind === "council";
    const numberLabel = `${isCouncilBill ? "議会案" : "議案"}第${bill.number}号`;
    return {
      ...bill,
      anchor: `${isCouncilBill ? "council-bill" : "bill"}-${bill.number}`,
      numberLabel,
      searchText: normalize(
        `${numberLabel} ${isCouncilBill ? "議会案" : `議第${bill.number}号`} ${bill.category} ${bill.title} ${bill.headline} ${bill.summary}`
      ),
    };
  }),
}));

export function KoriyamaBills() {
  const sessionId = useId();
  const queryId = useId();
  const categoryId = useId();
  const [selectedSessionId, setSelectedSessionId] = useState(sessions[0].id);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    if (window.location.hash !== "#bills") return;

    document.getElementById("bills")?.scrollIntoView();
    const url = new URL(window.location.href);
    url.hash = "";
    window.history.replaceState(window.history.state, "", url);
  }, []);

  const session =
    sessions.find(({ id }) => id === selectedSessionId) ?? sessions[0];
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const filtered = session.bills.filter(
    (bill) =>
      (!category || bill.category === category) &&
      words.every((word) => bill.searchText.includes(word))
  );

  return (
    <Container className="py-12">
      <section id="bills" tabIndex={-1} aria-labelledby="session-heading">
        <h2 id="session-heading" className="text-2xl font-bold">
          定例会の議案
        </h2>
        <div className="mt-4 grid max-w-md gap-1">
          <label htmlFor={sessionId} className="text-sm font-bold">
            定例会を選ぶ
          </label>
          <select
            id={sessionId}
            value={session.id}
            onChange={(event) => {
              setSelectedSessionId(event.target.value);
              setQuery("");
              setCategory("");
            }}
            className="min-h-10 min-w-0 rounded-md border bg-card p-2"
          >
            {sessions.map(({ id, label }) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <p className="mt-3 text-sm">{session.dates}</p>
        <p className="mt-1 text-sm">
          公表された市長提出議案・議会提出議案を掲載しています。
          {session.note && <span className="block">{session.note}</span>}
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
              {session.categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>
        <p role="status" className="my-3 text-sm">
          {session.label}の議案 {filtered.length}件
          {filtered.length !== session.bills.length &&
            `（全${session.bills.length}件）`}
        </p>
        {filtered.length ? (
          <ul className="divide-y border-y bg-card">
            {filtered.map((bill) => (
              <li id={bill.anchor} key={`${session.id}-${bill.anchor}`}>
                <article className="px-4 py-4 sm:px-5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-mirai-text-secondary">
                    <span>{bill.numberLabel}</span>
                    <span className="rounded bg-mirai-gradient px-2 py-0.5 font-bold text-primary">
                      {bill.category}
                    </span>
                    {"result" in bill && <span>{bill.result}</span>}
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
          {session.label}の議案を、郡山市が公表した資料をもとに要約しています。
        </p>
        <ul className="mt-2 space-y-1 text-primary underline">
          {session.sources.map((source) => (
            <li key={source.url}>
              <a href={source.url}>{source.label} ↗</a>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
