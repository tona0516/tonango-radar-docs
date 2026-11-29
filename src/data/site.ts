export const SITE = {
  name: "TonangoRadar",
  tagline: "World of Warships 向け 無料戦績レーダー",
  description:
    "World of Warships の試合が始まると自動で戦績を表示する、Windows 向けの無料アプリ「TonangoRadar」の公式サイトです。チームの戦力比較や、各プレイヤーの成績確認に使えます。",
  copyright: "© 2026 tonango",
} as const;

export const LINKS = {
  download:
    "https://drive.google.com/drive/folders/1CoVadYdK-zhtJcM2-O9qBCmRSSbC_dLm?usp=sharing",
  discord: "https://discord.com/users/361167004217901066",
  wows: "https://worldofwarships.com/",
  wowsNumbers: "https://asia.wows-numbers.com/",
  wowsPr: "https://asia.wows-numbers.com/personal/rating",
  wowsReplayHelp: "https://wargaming.net/support/ja/products/wows/article/15038/",
} as const;

export interface NavItem {
  label: string;
  href: string;
  description: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  {
    label: "はじめかた",
    href: "/start/",
    description: "ダウンロード・インストール・初回設定",
  },
  {
    label: "つかいかた",
    href: "/guide/",
    description: "画面の見かた・ツールバー・戦闘履歴",
  },
  {
    label: "見かた・設定",
    href: "/reference/",
    description: "色の見かたと全17項目の解説",
  },
  {
    label: "困ったときは",
    href: "/faq/",
    description: "よくある症状と問い合わせ先",
  },
];
