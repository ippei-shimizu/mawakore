# shelf（棚）★看板機能

対応: `docs/mawakore-prd.md` §4-5

棚の作成・公開設定、シリーズ登録（既存登録からのサジェスト）、コンプ自己申告、単価設定。無料は棚2つまで。

## 現在の構成

issue #8でデザイン方向性検証のため、ダミーデータで棚一覧・棚詳細を実装済み。

```
shelf/
├── components/
│   └── shelf-card.tsx      # 一覧の1枚のカード（このfeature専用）
├── data.ts                  # ダミーデータ（shelves配列）。Supabase連携は未実装
├── types.ts                  # Shelf, ShelfItem
├── shelf-list-screen.tsx     # マイ棚一覧
├── shelf-detail-screen.tsx   # 棚詳細
└── index.ts                  # バレルエクスポート
```

`api.ts`（Supabase RPC経由のCRUD）・`hooks/`・`store.ts`は未実装。バックエンド接続時に追加する。

## 関連

- 公開範囲の判定（鍵アカウント×棚の公開設定×フォロー関係）は必ずSupabaseのRPC（`SECURITY DEFINER`）経由で行う。クライアント側で権限判定ロジックを持たない（`docs/mawakore-design-doc.md` §5）
