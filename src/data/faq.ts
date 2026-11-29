export interface FaqItem {
  id: string;
  question: string;
  summary: string;
  details: readonly string[];
  defaultOpen?: boolean;
}

export const TOP_FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "free",
    question: "利用料金はかかりますか？",
    summary: "完全無料で利用できます。課金プランや利用期限はありません。",
    details: [],
  },
  {
    id: "no-account",
    question: "アカウント登録やAPIキーの取得は必要ですか？",
    summary:
      "不要です。アプリをインストールして、ゲームが入っているフォルダを1回選ぶだけですぐに使えます。",
    details: [],
  },
  {
    id: "safety",
    question: "ゲームファイルを書き換えたり、規約違反になりませんか？",
    summary:
      "ゲーム本体のファイル変更や改造は一切行いません。ゲーム標準のリプレイ情報と公式の公開戦績データのみを参照して動く外部アプリです。",
    details: [],
  },
  {
    id: "modes",
    question: "ランダム戦以外にも、ランク戦やクラン戦で使えますか？",
    summary:
      "はい、利用できます。対人戦の過去成績をもとに表示され、クラン戦では別サーバーの敵チームも自動で判別します。",
    details: [],
  },
  {
    id: "steam",
    question: "Steam版の World of Warships でも使えますか？",
    summary:
      "はい、Game Center版と Steam版の両方に対応しています。どちらも同じ手順でフォルダを指定できます。",
    details: [],
  },
  {
    id: "auto-detect",
    question: "試合が始まるたびに手動で更新ボタンを押す必要がありますか？",
    summary:
      "必要ありません。対戦が始まると自動で検知し、待機画面から戦績テーブルへ切り替わります。",
    details: [],
  },
];

export const DETAIL_FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "smartscreen",
    question: "インストール時に「Windows によって PC が保護されました」と表示されます",
    summary: "個人開発の無料アプリのため表示される、Windows 標準の確認画面です。",
    defaultOpen: true,
    details: [
      "画面内の「詳細情報」をクリックすると「実行」ボタンが表示されます。そのまま「実行」をクリックしてインストールを進めてください。",
      "必ず本サイトの「無料ダウンロード」リンク（公式 Google Drive）から取得したインストーラをご利用ください。",
    ],
  },
  {
    id: "not-detected",
    question: "試合が始まっても「戦闘待機中」のまま画面が切り替わりません",
    summary: "まずは以下の3点を順番に確認してください。",
    defaultOpen: true,
    details: [
      "左メニューの「設定」＞「ゲームクライアントパス設定」で、WorldOfWarships.exe が入っているフォルダが正しく選ばれているか確認してください（Game Center版・Steam版どちらも同様です）。",
      "「設定」＞「全体設定」で、実際にプレイしているサーバー（Asia / EU / NA）が選ばれているか確認してください。",
      "他のModや設定で「リプレイの記録」を無効にしていないか確認してください。TonangoRadar はゲームが出力するリプレイ情報（replays フォルダ内の情報）をもとに試合開始を検知しています。",
    ],
  },
  {
    id: "status-labels",
    question: "戦績の欄に「PRIVATE」「N/A」「ERROR」と表示されます",
    summary: "それぞれデータの状態を表しており、アプリの故障ではありません。",
    defaultOpen: true,
    details: [
      "PRIVATE：そのプレイヤーが Wargaming 公式設定で戦績を非公開にしているため取得できません。",
      "N/A：その艦での対人戦（PvP）が 0 戦（初乗りなど）、または対人戦の記録がない場合に表示されます。期待値データが登録されていない新しい艦などで PR が N/A になることもあります。",
      "ERROR：一時的な通信トラブルなどでその項目の取得に失敗した状態です。次の試合で自動回復することがほとんどです。",
    ],
  },
  {
    id: "server-change",
    question: "設定でサーバーを変更したのに、今の試合に反映されません",
    summary: "全体設定の変更は「次の試合から」反映される仕様です。",
    details: [
      "すでに始まっている試合の画面には反映されませんが、次の対戦からは新しいサーバー設定で取得されます。",
      "なお、クラン戦では味方と異なるリージョンの敵チームと当たった場合でも、自動で敵のサーバーを判別して戦績を取得します。",
    ],
  },
  {
    id: "freeze-or-glitch",
    question: "画面が固まった、または表示が崩れて反応しません",
    summary: "画面をリロード（再読み込み）することで多くの場合は改善します。",
    details: [
      "左端サイドメニューの一番下にある「更新」ボタンをクリックするか、キーボードの F5 キーを押して画面を再読み込みしてください。",
    ],
  },
  {
    id: "update-issue",
    question: "アプリ内の自動アップデートが失敗した、または手動で入れ直したい",
    summary: "配布ページから最新インストーラをダウンロードして上書きできます。",
    details: [
      "設定画面上部の案内にある「ダウンロードページを開く」または本サイトの「無料ダウンロード」から最新のインストーラを取得し、そのまま実行して上書きインストールしてください。",
    ],
  },
];

export interface ErrorCodeBand {
  range: string;
  cause: string;
  action: string;
}

export const ERROR_CODE_BANDS: readonly ErrorCodeBand[] = [
  {
    range: "[E1001] 〜 [E1202]",
    cause: "Wargaming API や WoWS Numbers との通信に失敗しています。",
    action: "インターネット接続を確認したうえで、少し時間をおいて画面の「再試行」ボタンを押してください。",
  },
  {
    range: "[E1501] 〜 [E1508]",
    cause: "アプリのバージョン確認、または自動更新の処理でエラーが発生しました。",
    action: "「再試行」を試すか、ダウンロードページから最新インストーラを手動で上書きインストールしてください。",
  },
  {
    range: "[E2001] 〜 [E2003]",
    cause: "設定ファイルや戦闘履歴ファイルの読み書きに失敗しています。",
    action: "アプリを再起動してください。改善しない場合はセキュリティソフトのブロック設定やフォルダの書き込み権限を確認してください。",
  },
  {
    range: "[E2101] 〜 [E2202]",
    cause: "ゲームのフォルダ設定、またはリプレイ情報の読み取りに問題があります。",
    action: "設定画面から WorldOfWarships.exe のあるフォルダをもう一度指定し直してください。",
  },
  {
    range: "その他のエラーコード",
    cause: "予期しないエラーが発生しています。",
    action: "画面の再試行またはアプリの再起動をお試しください。改善しない場合はエラーコードとログを添えて Discord よりご連絡ください。",
  },
];
