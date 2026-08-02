# @mawakore/supabase

Supabase CLI管理下のマイグレーション・RPC関数・Edge Functions（`docs/mawakore-design-doc.md` §8, §5）。`supabase init`で生成された標準構成。

## 権限モデルの原則（§5 ★最重要。実装前に必ず読むこと）

- 全テーブルで**RLSを有効化**し、明示的に許可した操作以外は拒否する
- 読み書きは**`SECURITY DEFINER`のRPC関数経由のみ**。ただし`SECURITY DEFINER`はRLSを完全にバイパスするため、「RLSが守ってくれる」という前提を持たない。安全性の実体はRPC関数自体の実装レビューにある
- 全`SECURITY DEFINER`関数で**`search_path`を明示的に固定する**（固定し忘れは既知の権限昇格の脆弱性クラス）
- RPC関数は`public`ではなく`private`スキーマに置き、`EXECUTE`権限を最小化する
- `service_role`キーはクライアントに絶対含めない（Edge Functionsのみ）
- R2の署名付きURL発行は**Edge Function経由のサーバーサイドで行う**（クライアント直接署名は不可。Cloudflareが明示的に禁止している）
- pgTAP等で「他人のIDでは読めない／書けない」ことをRPC単位で自動テストする

## ディレクトリ

```
supabase/
├── config.toml
├── migrations/    # スキーマ変更。必ずGit管理下に置く
└── functions/      # Edge Functions（RevenueCat Webhook、通報処理、R2署名URL発行など少数のみ）
```

生成されたTypeScript型（`supabase gen types typescript`）は`packages/shared`から再エクスポートし、`apps/mobile`が参照する想定。
