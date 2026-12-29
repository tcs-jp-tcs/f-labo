<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Fラボ（フォーミュラ研究所）プロジェクト概要

## このサイトについて
- F1 を中心としたフォーミュラカーレースのメディアサイト（正式名「フォーミュラ研究所」、略称「Fラボ」）。
- 本番 URL: https://formula-labo.com（2027-01-01 の切り替えから。それまでは https://f-labo.vercel.app）。住所は `src/lib/siteConfig.ts` の `SITE_URL`、前の住所からの転送は `REDIRECT_OLD_HOST`（off / temporary / permanent）で切り替える。
- ニュース、スケジュール、放送予定、レース結果、順位表、レースレビュー、サーキット図鑑、検定（F1 トリビアクイズ）を掲載している。
- データ上は F1 / F2 / F3 / SF（スーパーフォーミュラ）/ INDY を扱えるが、現在の表示は `src/lib/displayConfig.ts` で絞っている（結果・スケジュール・順位表・放送予定は F1 のみ、ニュースは INDY を非表示）。DB のデータは消さず、表示だけを止める方針。
- 日本語のURLに加えて、英語だけの入口 `/en`（ホーム・カレンダー・サーキット図鑑）がある。日本語・英語・ポルトガル語・スペイン語のメニューや見出しは自前の言葉、それ以外の言語と記事本文は Google 翻訳ウィジェットで訳す。
- 初めて来た人には端末の言語で自動的に開く（検索エンジンのロボットには常に日本語）。選んだ言語は `localStorage` の `flabo_lang` に覚える。

## 使っている技術
- Next.js 16.2.6（App Router、`src/app`）/ React 19.2.4 / TypeScript 5
- Tailwind CSS v4（`@tailwindcss/postcss`）
- Supabase（`@supabase/supabase-js`）: 記事・日程・結果などのデータ、バナー画像の Storage（`banner-images` バケット）
- Vercel: ホスティング（このディレクトリは Vercel プロジェクト `f-labo` にリンク済み）
- Google Analytics 4（`src/app/layout.tsx` で読み込み）
- フォント: `next/font/google`（Orbitron、Noto Sans JP など）
- スクリプト実行用: `tsx`、`dotenv`

## フォルダ構成
```
src/
  app/
    (ja)/         日本語のページ（<html lang="ja">）
    (en)/en/      英語の入口（<html lang="en">）
    (admin)/      管理画面と login / logout API
    global-not-found.tsx   404
  components/     共通コンポーネント（LangProvider＝言語、TzProvider＝時刻）
    site/         画面の部品（Shell＝上の帯と下のボタン、Text＝言葉・日時、Blocks など）
    admin/        管理画面用コンポーネント
  data/           2027年カレンダー・仮のコース図・ラップチャートのデータ（JSON）
  lib/            データ取得層（Supabase）・設定・型（data.ts）
    siteConfig.ts   名前・下のボタン・ロゴと顔写真の表示をまとめて切り替える設定
    i18n.ts         自前の訳（日本語 → 英・葡・西）
    season2027.ts / teams.ts / teamHistory.ts / drivers.ts   日程・新車発表・チーム・チームの歴史・ドライバー
  proxy.ts        /admin 配下の認証（Next.js 16 で middleware.ts から改称）
public/
  circuit-maps/   サーキット図鑑の「動くコースマップ」HTML（{map_embed_key}.html）
  images/ icons/ flabo-icons/   画像・アイコン
  manifest.json / admin-manifest.json   PWA マニフェスト（サイト用 / 管理画面用）
scripts/          ニュース投入・バナー画像アップロードなどの手動実行スクリプト
```

## 主なページ
| パス | 内容 |
|---|---|
| `/` | ホーム（ヒーローニュース、次戦、結果、順位、バナーなど） |
| `/news`、`/news/[id]`、`/news/archive` | ニュース一覧・記事・アーカイブ |
| `/schedule` | 2027年カレンダー |
| `/results` | レース結果 |
| `/standings` | 順位表 |
| `/review`、`/review/[slug]` | レースレビュー |
| `/garage`、`/garage/[team]` | ピットガレージ（チーム・ドライバー。2027年の車はシャッターの向こう） |
| `/museum`、`/museum/[car]` | ミュージアム（往年の名車の3D）。車は `lib/museum.ts` と `public/cars/{id}/`、表示は `siteConfig.ts` の `SHOW_MUSEUM` |
| `/season/2026` | 2026年の振り返り（最終戦のラップチャート） |
| `/menu`、`/credits` | メニュー、写真・図の出典 |
| `/en`、`/en/calendar`、`/en/circuits`、`/en/circuits/[slug]` | 英語の入口 |
| `/circuits`、`/circuits/[slug]` | サーキット図鑑 |
| `/quiz`、`/quiz/[id]` | Fラボ検定（F1 トリビア）。いまは非表示で、開くとホームへ移る（`siteConfig.ts` の `SHOW_QUIZ`） |
| `/about`、`/contact`、`/privacy` | 運営者情報・お問い合わせ・プライバシーポリシー |
| `/admin`、`/admin/plan`、`/admin/report`、`/admin/login` | 管理画面（SNS/GA4 の数値、コンテンツプラン、分析レポート、ログイン） |
| `/api/admin/login`、`/api/admin/logout` | 管理画面のログイン・ログアウト API |

- 公開ページの多くは `export const revalidate = 0`、管理画面は `dynamic = "force-dynamic"` で、Supabase の最新状態を毎回表示する。
- `robots.ts` で `/admin` と `/api/admin` はクロール対象外。

## データ（Supabase）
- 公開ページは `src/lib/supabase.ts`（anon キー）で読み取る。
- 管理画面のみ `src/lib/supabaseAdmin.ts`（service_role キー、サーバー専用）で、RLS で anon から読めない `sns_posts` / `ga4_daily` / `ga4_channels` / `sns_followers` などを読む。
- コードから参照している主なテーブル: `news`, `schedules`, `race_results`, `standings`, `reviews`, `circuits`, `circuit_winners`, `quizzes`, `embeds`, `affiliate_banners`, `site_settings`, `content_plan`, `insights`, `audience_countries`, `audience_agegender`, `sync_runs` など。
- `news` テーブルは anon では書き込めない（SELECT のみ）。書き込みは service_role キーか、同梱の `.sql` を管理権限で実行する。

## 環境変数（`.env.local`、Git 管理外）
- `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY`: 必須（未設定だと `supabase.ts` がエラーを投げる）
- `SUPABASE_SERVICE_ROLE_KEY`: 管理画面・書き込み系スクリプト用
- `ADMIN_PASSWORD`: 管理画面のログインパスワード
- `ADMIN_SESSION_SECRET`: 管理画面セッション Cookie の HMAC 署名鍵
- Vercel 側の環境変数にも同じ値を登録する。

## コマンド
```bash
npm run dev     # 開発サーバー（http://localhost:3000）
npm run build   # 本番ビルド（公開前の確認に使う）
npm run start   # ビルド結果をローカルで起動して確認

# スクリプト（.env.local を読み込む）
npx tsx scripts/insert-news.ts                          # ニュース追加＋古い記事のアーカイブ
npx tsx scripts/seed-news.ts [--execute]                # data.ts のニュースを投入（既定はドライラン）
npx tsx scripts/upload-banner-image.ts <画像> [--as <名前>] [--banner <id>] [--execute]
                                                        # バナー画像を Storage へ（既定はドライラン）
```
- `package.json` に lint / test のスクリプトは無い。
- 公開手順: GitHub リポジトリ `tcs-jp-tcs/f-labo` の `main` ブランチに push すると、Vercel が自動で本番に公開する。
  ```bash
  npm run build          # 先にローカルでビルドが通ることを確認
  git push origin main   # push すると Vercel が本番に自動デプロイ
  ```
  `main` への push はそのまま本番に出るので、push する前にビルドが通ることを確認する。

## 作業するときの注意点
- Next.js 16 は従来と仕様が違う。コードを書く前に `node_modules/next/dist/docs/` を確認する（上記の注意書きを参照）。例: ミドルウェアは `src/proxy.ts`。
- `SUPABASE_SERVICE_ROLE_KEY` などの秘密値に `NEXT_PUBLIC_` を付けない。`supabaseAdmin.ts` を `"use client"` のファイルから import しない。
- `.env*` と `.vercel` は `.gitignore` 済み。コミットしない。
- 表示するシリーズ・ニュースカテゴリは `src/lib/displayConfig.ts` で切り替える。ニュースの INDY を戻すときは `HIDDEN_NEWS_CATEGORIES` を空にし、`NewsArchive` の `TABS` にも `"INDY"` を戻す。
- 動くコースマップを追加するときは `public/circuit-maps/{key}.html` を置き、`circuits.map_embed_key` にそのキーを設定する。HTML の実在チェックをサーバー側の `fs.existsSync` で行うため、`next.config.ts` の `outputFileTracingIncludes` で `public/circuit-maps/**` を含めている（消さない）。
- バナー画像は `public/images/` に置かず、`scripts/upload-banner-image.ts` で Supabase Storage に上げて `affiliate_banners.image_url` を更新する（デプロイ不要で反映される）。
- スクリプトは既定でドライランのものがある。実際に書き込むときだけ `--execute` を付ける。
- ルートレイアウトは (ja) / (en) / (admin) の3つ。`<html>` の中身は `components/site/RootFrame.tsx` にまとめてある。
- 画面に出す固定の言葉は `<T>日本語</T>` で書き、`lib/i18n.ts` に英・葡・西の訳を足す。訳させたくない名前や数字は `<Keep>` / `<Name>` を使う。
- サーバー側でも使う定数やクラス名は `"use client"` のファイルに置かない（読み込むと文字列にならない）。
- 日本語と英語の両方があるページは `lib/altLinks.ts` で hreflang を結び、`sitemap.ts` にも同じ対を入れる。
- 2027年の日程とサーキット図鑑の足りない7か所は `src/data` から出している。DB の `schedules` / `circuits` に登録したら、そちらへ寄せる。
