# AGENTS.md

このファイルは、AI エージェントが本リポジトリ（`tonango-radar-docs`）で作業する際のガイドラインです。

## プロジェクト概要

World of Warships 向け戦績レーダーアプリ「TonangoRadar」の公式 Web サイトおよびユーザーガイドです。
専門知識のない一般的な PC ユーザーや WoWS プレイヤーが、迷わずダウンロード・初期設定・活用できることを目的としています。

- **技術スタック**: Astro 5 + Tailwind CSS v4（`@tailwindcss/vite`）+ TypeScript + `@astrojs/sitemap`
- **デプロイ**: `main` ブランチへの push により `.github/workflows/deploy.yml` が実行され、`npm run check` および `npm run build` を経て GitHub Pages へ自動デプロイされます
- **公開 URL**: `https://tona0516.github.io/tonango-radar-docs/`（`base: "/tonango-radar-docs"`）

## ディレクトリ・主要ファイル構成

- `astro.config.mjs`: サイト URL・`base`・サイトマップ・Tailwind Vite プラグイン設定
- `src/layouts/BaseLayout.astro`: HTML 共通シェル、SEO/OGP メタ、Google Fonts（`BIZ UDPGothic` / `IBM Plex Mono`）
- `src/styles/global.css`: Naval Tactical HUD（ダーク専用）デザイントークンおよび共通パネルスタイル
- `src/utils/url.ts`: `withBase()` / `absoluteUrl()` ヘルパー
- `src/data/`: サイト定数・構造化データ
  - `site.ts`: ナビゲーション、外部リンク定数
  - `reference.ts`: 8段階レーティングカラー、バーチャート配色、全17種類の統計項目データ
  - `faq.ts`: FAQ 項目およびエラーコード帯データ
- `src/components/`: 共通 UI コンポーネント（`Header.astro`, `Footer.astro`, `Icon.astro`, `ScreenshotFrame.astro`, `CtaBanner.astro`）
- `src/pages/`: 5ページ構成＋404ページ
  - `index.astro`: トップページ（`/`）
  - `start.astro`: はじめかた（`/start/`）
  - `guide.astro`: つかいかた（`/guide/`）
  - `reference.astro`: 見かた・設定（`/reference/`）
  - `faq.astro`: 困ったときは（`/faq/`）
  - `404.astro`: ページ未検出（`/404.html`）
- `public/`: ビルド時そのまま配信される静的ファイル
  - `img/*.webp` / `img/ogp.png`: スクリーンショット・アイコン（`.webp` 形式）および OGP 用 PNG 画像
  - `favicon.ico` / `robots.txt` / `googlefce3fb66e7a7d359.html`: 運用・SEO 確認用ファイル（意図なく変更・削除しないこと）
- `dist/`, `.astro/`, `node_modules/`: ビルド生成物・依存パッケージ（`.gitignore` 対象）

## コマンド・動作確認

```sh
# 依存関係のインストール
npm install

# ローカル開発サーバ起動（プレビュー確認）
npm run dev

# 型・テンプレートチェック
npm run check

# 本番ビルド（dist/ 生成）
npm run build

# ビルド結果のプレビュー
npm run preview
```

変更後は以下を確認してください。

1. `npm run check` および `npm run build` がエラーなく完了すること
2. `dist/` 配下に期待通りのページ・画像・サイトマップが生成されていること
3. 内部リンクや画像パスに `/tonango-radar-docs/` プレフィックス漏れがないこと（必ず `withBase()` を通すこと）

## デザイン・執筆規約

### Naval Tactical HUD（ダーク専用）

アプリ本体（`tonango-radar`）と同一のトーン＆マナーを維持してください。

- **基本カラー**: 背景 `#0b1118` / パネル `#111a24` / サブ面 `#1a2634` / ボーダー `#223244` / テキスト `#e2e8f0`・`#b6c6d8`・`#8fa3b8`
- **アクセント**: プライマリ `#0ea5e9` / 味方 `#2dd4a8` / 敵 `#f85a3e` / 自艦ハイライト `#d4af37`
- **禁止表現**: 紫グラデーション、色相グラデーション文字・背景、ネオン発光、装飾ブロブ、絵文字、見出しやボタンの感嘆符（`!` / `！`）、過度なループ・拡大アニメーションは使用しないでください
- **アイコン**: `src/components/Icon.astro`（Lucide、1.5px ストローク）に統一してください

### URL・アセットパス

- **内部リンク・画像**: `src/utils/url.ts` の `withBase()` を必ず使用します（例: `href={withBase("/start/")}`, `src={withBase("/img/appicon.webp")}`）。生の `"/start/"` や `"/img/..."` は GitHub Pages のサブパス配信でリンク切れになるため厳禁です。
- **外部リンク**: `target="_blank" rel="noopener noreferrer"` を付与してください。
- **画像**: `public/img/` 配下に WebP 形式（`.webp`）で配置し、プレイヤー名等の個人情報が含まれる場合はマスキング処理を行ってください。

### 言葉遣い

- サイト言語は日本語（`lang="ja"`）です。
- 一般の PC ユーザー向けに平易な表現を使い、内部実装の技術用語（ファイル名・言語名・プロトコル詳細など）を前面に出しすぎないよう配慮してください。エラーコード等の専門情報は「困ったときは」の折りたたみ詳細などに整理して掲載します。
