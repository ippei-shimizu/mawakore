# timeline

対応: `docs/mawakore-prd.md` §6.2-6.7

投稿（自由写真・任意入力）、いいね、リアクションスタンプ、コメント、フォロー中／新着／タグ検索タブ。

いいね・リアクション・コメントは棚（飾る）側には存在しない、タイムライン投稿に閉じた概念（`docs/mawakore-prd.md` §6.5）。

## いまの状態（issue #12）

**3画面のUIとモックデータだけ。** Supabase連携（投稿・いいね・コメントの永続化）と画像の取り込み・
アップロードは別issue。押した結果は画面のstateに載るだけで保存されないため、その旨を各画面に出している。

タイムライン内のネイティブ広告（PRD §11.1 で許容されている唯一の投稿枠）はまだ入れていない。

## 内部構成

```
timeline/
├── components/          # この機能でしか使わない部品（入力欄・タブ・チップ類を含む）
├── mock-data.ts         # 投稿・コメントのモック。シリーズは features/shelf/mock-data から引く
├── types.ts             # ドメイン型と、PRDの表がそのまま式になっている関数
├── timeline-screen.tsx  # 一覧（3タブ）
├── post-composer-screen.tsx  # 投稿作成（モーダル）
└── post-detail-screen.tsx    # 投稿詳細＋コメント（push）
```

`api.ts`（Supabase RPC）と `hooks/` はまだ無い。RPC接続の際に足す。

`components/text-field.tsx` は `@/components/ui` に入力欄が無いための暫定でここに置いている。
2つ目のfeatureから必要になった時点で `src/components/ui/` へ昇格させる（AGENTS.md「コロケーションの原則」）。
