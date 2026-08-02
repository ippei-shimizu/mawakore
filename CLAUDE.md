# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクトの現状

`apps/mobile`にExpo Router/TypeScriptアプリの雛形とpnpmモノレポ構成（`packages/shared`, `packages/supabase`）が構築済み。ただし`features/*`の中身（画面・ロジック）はまだ実装されていない（各`features/*/README.md`にPRD対応節と想定構成のみ記載）。ディレクトリ構造・コンポーネント設計の具体的なルールは`apps/mobile/AGENTS.md`を参照すること。

## ドキュメント（この順で読むこと）

- `docs/mawakore-mrd.md` — **なぜ**作るか：市場機会、ターゲットユーザー、解くべき課題、競合分析、KPI、マネタイズ、ローンチ戦略。プロダクトの根拠となる一次情報。
- `docs/mawakore-prd.md` — **何を**作るか：機能レベルの仕様（撮影・登録、シリーズ・コンプ管理、棚、SNS機能、オンボーディング、マネタイズの詳細、着せ替え）。命名・商標の背景はMRDを参照している。
- `docs/mawakore-design-doc.md` — **どう**作るか：技術アーキテクチャとスタックの選定理由。何を却下したかの意思決定記録（§10）付き。

プロダクト・アーキテクチャに関する判断をする際は、すでにMRD/PRD/Design Docで結論が出ていないか確認すること。各ドキュメントには「未確定事項」節があり、本当にまだ決まっていない事項はそこに列挙されている。

### 表記上の制約（ユーザー向けテキスト全般に適用）

「ガチャ／GACHA／ガチャガチャ／ガチャポン／ガシャポン」はいずれも登録商標（タカラトミーアーツ／バンダイ）のため、アプリ内UIテキスト・ストア掲載文・LPには使用不可。代わりに**カプセルトイ**を使うこと。ただしユーザー生成コンテンツ（シリーズ名・ハッシュタグ・投稿本文）やリアクションスタンプの語彙（神引き、かぶった等）は対象外（`docs/mawakore-prd.md` §0.1）。

## Git / GitHub運用

- **コミットメッセージ・Pull Requestのタイトルと本文は、基本的に日本語で書く。** 例外はConventional Commitsの`type`プレフィックス（`feat:`/`fix:`/`docs:`等）のみで、標準表記として英語のまま使う。それ以外（説明文、PRタイトル、本文の各セクション）はすべて日本語にする。理由: `docs/`・このCLAUDE.mdを含め、リポジトリ内のドキュメントはすべて日本語で書かれており、PRだけ英語だと浮く。
- コミット＋pushを一括で行う場合は `.claude/skills/commit-push/`、Draft PRの作成は `.claude/skills/create-pr/`、issueの作成とプロジェクトボード（projects/11）への登録は `.claude/skills/create-issue/`、PRマージ後の後片付け（main checkout・pull・作業ブランチ削除）は `.claude/skills/cleanup-branch/` のスキルを使う。いずれもこの日本語方針に沿って書かれている。
- issue・PRのassigneeは常に `ippei-shimizu`（リポジトリオーナー本人）にする。

## 計画中のアーキテクチャ（`docs/mawakore-design-doc.md`より）

プロダクトはiOSアプリ（Expo/React Native）で、プロダクトの差別化そのものである2つの看板機能を持つ。これらの品質は絶対に妥協しないこと。

1. 端末内での背景自動切り抜き（Vision frameworkを、自作のExpo Modules API Swiftラッパー経由で呼ぶ）
2. ジャイロ連動の物理演算（「傾けると転がる」）。React Native Skia + Reanimated（v4）のworklet内で描画、**60fps必須**。バージョン起因の実装上の注意点（`runOnJS`廃止等）は`apps/mobile/AGENTS.md`参照

実装時に維持すべき主要なアーキテクチャ上の決定：

- **自前バックエンドは持たない。** Supabase（Auth・Postgres・Edge Functions）＋ Cloudflare R2（画像ストレージ、エグレス無料）＋ RevenueCat（課金）。サーバー側での画像処理は行わない。
- **テーブルへのアクセスは必ず`SECURITY DEFINER`のRPC関数経由**とし、RLSのみに頼った直接アクセスは行わない。権限判定（棚の公開設定 × アカウントの鍵設定 × フォロワー関係）は入れ子構造で複雑なため、各テーブルのRLSに分散させると書き漏らしが致命的な事故になる（Design Doc §5、★最重要）。とはいえ全テーブルでdefault-denyのRLSは有効化する。
- **画像は端末内で圧縮・切り抜きしてからR2にアップロードする**（長辺1024px程度にリサイズ、WebP変換、アルファ保持）。サーバー側の画像パイプラインは持たない。
- 最低対応OSは**iOS 17**（Vision frameworkの前景マスク生成APIが必要とする最低バージョン）。
- 開発は必ず**Expo prebuild + dev client**を使うこと。ネイティブモジュールを含むためExpo Goは使用不可。
- 積み上げ・棚のメイン画面に3Dレンダラを導入しないこと（Design Doc §4.3で明示的に不採用）。将来的な例外として、開封演出のような一度きりの見せ場でのReact Three Fiber利用のみ許容されている。
- リポジトリ構成はpnpm workspacesによるモノレポ：`apps/mobile`（Expoアプリ）、`packages/shared`（型定義・定数）、`packages/supabase`（マイグレーション・RPC関数・生成された型）、`docs/`。

## `mockups/`

**あくまで参考用**のUI検討アーティファクトであり、本番コードでもそのまま踏襲すべきデザインシステムでもない（`mockups/README.md`参照）。ここに描画されている見た目より、`docs/mawakore-prd.md` §13の世界観の方向性（カプセルの半透明感、原色に近いポップな配色、玩具・ゲーム筐体系の質感——ぬい日和的なパステルは明確に避ける）を優先すること。

- `*.dc.html`ファイルはClaude CodeのDesign Catalogコンポーネント形式。カスタム要素`<x-dc>`を使った自己完結型HTMLで、同ディレクトリの`support.js`（サイズが大きく生成物のため手編集は想定されていない）経由で読み込まれる。
- `ios-frame.jsx`はiOSデバイスフレームの再利用可能な雛形（ステータスバー、グラスピル型ナビ等）で、スターターコンポーネントからコピーされたもの。編集前に冒頭の`@ds-adherence-ignore`コメントを確認すること。スターターを再コピーすると手動での変更が上書きされる。
- `uploads/`にはモックアップ制作時に使った元の参考資料（スクリーンショット、生成画像、初期のMRD/PRDドラフトのコピー）が入っている。正とはならない資料であり、`docs/`配下のバージョン管理された文書が優先される。
