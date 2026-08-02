# shelf（棚）★看板機能

対応: `docs/mawakore-prd.md` §4-5

棚の作成・公開設定、シリーズ登録（既存登録からのサジェスト）、コンプ自己申告、単価設定。無料は棚2つまで。

## 想定する内部構成

```
shelf/
├── components/
├── hooks/
├── api.ts     # Supabase RPC経由（棚・シリーズ・アイテムのCRUD）
├── store.ts
└── types.ts
```

## 関連

- 公開範囲の判定（鍵アカウント×棚の公開設定×フォロー関係）は必ずSupabaseのRPC（`SECURITY DEFINER`）経由で行う。クライアント側で権限判定ロジックを持たない（`docs/mawakore-design-doc.md` §5）
