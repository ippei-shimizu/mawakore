# billing

対応: `docs/mawakore-prd.md` §11

サブスク（月額¥300／年額）、購入復元、課金状態に応じた広告非表示・機能解放。RevenueCat経由でレシート検証・サブスク状態を管理し、Webhookは`packages/supabase`のEdge Functionで受ける。

コアループ（撮る→切り抜く→飾る）とSNS機能は有料化しない（`docs/mawakore-prd.md` §11.2の原則）。

## 想定する内部構成

```
billing/
├── components/     # ペイウォールUI
├── hooks/          # 課金状態の購読（RevenueCat SDK）
└── types.ts
```
