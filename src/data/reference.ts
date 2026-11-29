export interface RatingTier {
  name: string;
  labelJa: string;
  summary: string;
  baseColor: string;
  darkDisplayColor: string;
  pr: string;
  damageRatio: string;
  winRate: string;
}

export const RATING_TIERS: readonly RatingTier[] = [
  {
    name: "Super Unicum",
    labelJa: "トップ層（超上級）",
    summary: "戦局を一人で左右する極めて高い実力のプレイヤー",
    baseColor: "#A00DC5",
    darkDisplayColor: "#d359f9",
    pr: "2450 以上",
    damageRatio: "1.6 以上",
    winRate: "65% 以上",
  },
  {
    name: "Unicum",
    labelJa: "上級プレイヤー",
    summary: "非常に高い勝率と安定感を誇る要注意プレイヤー",
    baseColor: "#D042F3",
    darkDisplayColor: "#ee7eff",
    pr: "2100 以上",
    damageRatio: "1.5 以上",
    winRate: "60% 以上",
  },
  {
    name: "Great",
    labelJa: "かなり優秀",
    summary: "チームの勝ち筋を作れる頼もしい実力者",
    baseColor: "#02C9B3",
    darkDisplayColor: "#5efbe4",
    pr: "1750 以上",
    damageRatio: "1.4 以上",
    winRate: "56% 以上",
  },
  {
    name: "Very Good",
    labelJa: "優秀",
    summary: "期待値以上の働きを安定して出せるプレイヤー",
    baseColor: "#318000",
    darkDisplayColor: "#68b13c",
    pr: "1550 以上",
    damageRatio: "1.2 以上",
    winRate: "54% 以上",
  },
  {
    name: "Good",
    labelJa: "平均以上",
    summary: "平均を上回り、堅実に役割をこなすプレイヤー",
    baseColor: "#44B300",
    darkDisplayColor: "#7de644",
    pr: "1350 以上",
    damageRatio: "1.0 以上",
    winRate: "52% 以上",
  },
  {
    name: "Average",
    labelJa: "標準",
    summary: "標準的な実力帯のプレイヤー",
    baseColor: "#FFC71F",
    darkDisplayColor: "#fffa5c",
    pr: "1100 以上",
    damageRatio: "0.8 以上",
    winRate: "50% 以上",
  },
  {
    name: "Below Average",
    labelJa: "やや控えめ",
    summary: "これから上達が見込まれる段階のプレイヤー",
    baseColor: "#FE7903",
    darkDisplayColor: "#ffaa48",
    pr: "750 以上",
    damageRatio: "0.6 以上",
    winRate: "47% 以上",
  },
  {
    name: "Bad",
    labelJa: "成長中",
    summary: "経験が浅いか、この艦艇にまだ慣れていない段階",
    baseColor: "#FE0E00",
    darkDisplayColor: "#ff5c39",
    pr: "0 以上",
    damageRatio: "0 以上",
    winRate: "0% 以上",
  },
];

export interface ChartColorItem {
  label: string;
  color: string;
  samplePercent: number;
}

export const SHIP_TYPE_COLORS: readonly ChartColorItem[] = [
  { label: "潜水艦", color: "#233B8B", samplePercent: 8 },
  { label: "駆逐艦", color: "#D9760F", samplePercent: 24 },
  { label: "巡洋艦", color: "#27853F", samplePercent: 32 },
  { label: "戦艦", color: "#CA1028", samplePercent: 28 },
  { label: "空母", color: "#5E2883", samplePercent: 8 },
];

export const TIER_BAND_COLORS: readonly ChartColorItem[] = [
  { label: "Tier 1〜4", color: "#8CA113", samplePercent: 12 },
  { label: "Tier 5〜7", color: "#205B85", samplePercent: 31 },
  { label: "Tier 8〜★", color: "#990F4F", samplePercent: 57 },
];

export interface StatColumnItem {
  id: string;
  name: string;
  shortName: string;
  supportsShip: boolean;
  supportsOverall: boolean;
  defaultShip: boolean;
  defaultOverall: boolean;
  defaultShown: boolean;
  decimals: string;
  description: string;
  note?: string;
}

export const STAT_COLUMNS: readonly StatColumnItem[] = [
  {
    id: "pr",
    name: "PR",
    shortName: "PR",
    supportsShip: true,
    supportsOverall: true,
    defaultShip: true,
    defaultOverall: true,
    defaultShown: true,
    decimals: "0 / 1 / 2（初期値 0）",
    description:
      "WoWS Stats & Numbers 基準の総合実力指標（Personal Rating）です。値に応じて8段階の色で表示されます。",
  },
  {
    id: "winrate",
    name: "勝率",
    shortName: "勝率",
    supportsShip: true,
    supportsOverall: true,
    defaultShip: true,
    defaultOverall: true,
    defaultShown: true,
    decimals: "0 / 1 / 2（初期値 1）",
    description:
      "対人戦（PvP）での勝利割合（%）です。しきい値に応じて8段階の色で表示されます。",
  },
  {
    id: "damage",
    name: "ダメージ",
    shortName: "ダメ",
    supportsShip: true,
    supportsOverall: true,
    defaultShip: true,
    defaultOverall: false,
    defaultShown: true,
    decimals: "0 / 1 / 2（初期値 0）",
    description:
      "1戦あたりの平均与ダメージです。艦成績ではその艦艇のサーバー期待値に対する比率で色分けされます。",
    note: "ツールバーの「K単位」を ON にすると 1,000 以上を K / M / G 表記で省略できます。",
  },
  {
    id: "max-damage",
    name: "最大ダメージ",
    shortName: "最大",
    supportsShip: true,
    supportsOverall: true,
    defaultShip: false,
    defaultOverall: false,
    defaultShown: false,
    decimals: "なし",
    description:
      "艦成績では「その艦で出した最高ダメージ」、総合成績では「全艦艇での最高ダメージと達成艦名」を表示します。",
    note: "総合成績の艦名をクリックすると WoWS Numbers の該当艦艇ページを開けます。ツールバーの「K単位」を ON にすると 1,000 以上を K / M / G 表記で省略できます。",
  },
  {
    id: "kd",
    name: "K/D",
    shortName: "K/D",
    supportsShip: true,
    supportsOverall: true,
    defaultShip: true,
    defaultOverall: false,
    defaultShown: true,
    decimals: "0 / 1 / 2（初期値 1）",
    description:
      "撃沈数を「撃沈された回数」で割った値です。1回も沈んでいない場合は分母を 1 として計算します。",
  },
  {
    id: "frags",
    name: "撃沈",
    shortName: "撃沈",
    supportsShip: true,
    supportsOverall: true,
    defaultShip: false,
    defaultOverall: false,
    defaultShown: false,
    decimals: "0 / 1 / 2（初期値 1）",
    description: "1戦あたりに撃沈した敵艦の平均数です。",
  },
  {
    id: "xp",
    name: "経験値",
    shortName: "EXP",
    supportsShip: true,
    supportsOverall: true,
    defaultShip: false,
    defaultOverall: false,
    defaultShown: false,
    decimals: "0 / 1 / 2（初期値 0）",
    description:
      "プレミアムアカウント補正を含めた1戦あたりの平均取得経験値です。",
  },
  {
    id: "battles",
    name: "戦闘数",
    shortName: "戦数",
    supportsShip: true,
    supportsOverall: true,
    defaultShip: true,
    defaultOverall: true,
    defaultShown: true,
    decimals: "なし",
    description:
      "対人戦（PvP）での出撃回数です。その艦やゲーム全体の慣れ具合の目安になります。",
    note: "ツールバーの「K単位」を ON にすると 1,000 以上を K / M / G 表記で省略できます。",
  },
  {
    id: "division",
    name: "分艦隊比",
    shortName: "分隊",
    supportsShip: true,
    supportsOverall: true,
    defaultShip: false,
    defaultOverall: false,
    defaultShown: false,
    decimals: "0 / 1 / 2（初期値 1）",
    description:
      "分艦隊（パーティ）で出撃した割合を 1〜3 の数値で表します。1 に近いほどソロ、3 に近いほど3人分艦隊が多いことを示します。",
  },
  {
    id: "badge",
    name: "技能バッジ",
    shortName: "バッジ",
    supportsShip: true,
    supportsOverall: true,
    defaultShip: true,
    defaultOverall: false,
    defaultShown: true,
    decimals: "なし",
    description:
      "艦艇の熟練度バッジです。艦成績では現在の艦のランク（E / 1st / 2nd / 3rd）、総合成績では各ランクの取得艦数を表示します。",
  },
  {
    id: "planes",
    name: "撃墜",
    shortName: "撃墜",
    supportsShip: true,
    supportsOverall: false,
    defaultShip: false,
    defaultOverall: false,
    defaultShown: false,
    decimals: "0 / 1 / 2（初期値 1）",
    description: "1戦あたりに撃墜した航空機の平均機数です（艦成績のみ）。",
  },
  {
    id: "accuracy",
    name: "命中率",
    shortName: "命中",
    supportsShip: true,
    supportsOverall: false,
    defaultShip: false,
    defaultOverall: false,
    defaultShown: false,
    decimals: "0 / 1 / 2（初期値 1）",
    description: "主砲と魚雷それぞれの命中率（主砲% | 魚雷%）を表示します（艦成績のみ）。",
  },
  {
    id: "survival-detail",
    name: "生存率(詳細)",
    shortName: "生存(詳)",
    supportsShip: true,
    supportsOverall: true,
    defaultShip: false,
    defaultOverall: false,
    defaultShown: false,
    decimals: "0 / 1 / 2（初期値 1）",
    description:
      "全体・勝利時・敗北時それぞれの生存率を「全体% | 勝% | 敗%」の形式で表示します。",
  },
  {
    id: "survival-all",
    name: "生存率(全体)",
    shortName: "生存(全)",
    supportsShip: true,
    supportsOverall: true,
    defaultShip: false,
    defaultOverall: false,
    defaultShown: false,
    decimals: "0 / 1 / 2（初期値 1）",
    description: "全戦闘における生存率（%）をシンプルに表示します。",
  },
  {
    id: "avg-tier",
    name: "平均Tier",
    shortName: "平均T",
    supportsShip: false,
    supportsOverall: true,
    defaultShip: false,
    defaultOverall: true,
    defaultShown: true,
    decimals: "0 / 1 / 2（初期値 1）",
    description: "これまで乗ってきた艦艇の加重平均Tierです（総合成績のみ）。",
  },
  {
    id: "tier-ratio",
    name: "Tier帯比",
    shortName: "Tier帯",
    supportsShip: false,
    supportsOverall: true,
    defaultShip: false,
    defaultOverall: false,
    defaultShown: false,
    decimals: "0 / 1 / 2（初期値 1）",
    description:
      "Low（Tier 1〜4）/ Mid（Tier 5〜7）/ High（Tier 8〜★）のどれを多く遊んでいるかを横棒グラフで表示します（総合成績のみ）。",
  },
  {
    id: "ship-type-ratio",
    name: "艦種比",
    shortName: "艦種",
    supportsShip: false,
    supportsOverall: true,
    defaultShip: false,
    defaultOverall: false,
    defaultShown: false,
    decimals: "0 / 1 / 2（初期値 1）",
    description:
      "潜水艦・駆逐艦・巡洋艦・戦艦・空母の使用割合を横棒グラフで表示します（総合成績のみ）。",
  },
];
