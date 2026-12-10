/**
 * サイト設定ファイル
 * Fork して別の地方議会向けに使用する場合はこのファイルを変更してください。
 * @see docs/kawasaki/20260304_1000_別地域向けfork手順.md
 */
export const siteConfig = {
  sourceRepository: process.env.NEXT_PUBLIC_SOURCE_REPOSITORY,
  siteName: "みらい議会＠郡山市",
  siteDescription:
    "郡山市議会に提出された議案をやさしい言葉で読み、郡山市の公式資料を確認できる自主運営サイトです。",
  cityName: "郡山市",
  councilName: "郡山市議会",
  keywords: [
    "みらい議会＠郡山市",
    "議案",
    "郡山市",
    "市議会",
    "地方政治",
    "政策",
    "解説",
  ],
  councilBaseUrl: "https://www.city.koriyama.lg.jp/site/gikai/index.html",
  /** 議案・議決結果の一覧ページ */
  councilBillsDetailUrl:
    "https://www.city.koriyama.lg.jp/soshiki/25/199146.html",
  twitterHashtag: "みらい議会郡山市版", // # なし
  externalLinks: {
    report: "https://forms.gle/PbZdpdRzTrsAuDST7",
    aboutNote: "",
    donation: "https://team-mir.ai/support/donation",
    teamAbout: "https://team-mir.ai/about",
    terms: "https://team-mir.ai/terms",
    privacy: "https://team-mir.ai/privacy",
    faq: "https://team-mirai.notion.site/FAQ-28cf6f56bae180bd84e7f7ae80f806a1",
  },
  /**
   * ページを管理する政党名（空文字列の場合は政党名を省略した汎用表現を使用）
   * 例: "チームみらい"
   */
  managingParty: "" as string,
  /**
   * サービス運営者情報
   * 利用規約や問い合わせ先に使用します。
   */
  operator: {
    name: "バクモン" as string,
    contactUrl: "https://x.com/bakumon0907" as string,
    /** 利用規約の準拠法・管轄裁判所（第一審の専属的合意管轄） */
    jurisdiction: "福岡地方裁判所" as string,
  },
  /**
   * AI機能の有効/無効設定
   * 本番環境のコスト管理のため、機能ごとにオン/オフを切り替えられます。
   */
  features: {
    /** AIチャット機能（議案への質問・テキスト選択からの質問）*/
    aiChat: false,
    /** AIインタビュー機能（議案当事者へのヒアリング）*/
    aiInterview: false,
    /**
     * チームみらいセクションの表示（トップページ・フッター・デスクトップメニュー）
     * 非公式運営など、党の公式サービスとして出さない場合は false にする。
     */
    showTeamMiraiSection: false as boolean,
  },
} as const;
