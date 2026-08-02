# チェックリスト: RLS / RPC セキュリティ

対象: `packages/supabase/migrations/**`、`SECURITY DEFINER`/RPCに関わる変更。出典: `packages/supabase/README.md`（§権限モデルの原則）。

- 全テーブルでRLSが有効化され、デフォルトdenyになっているか
- **新規作成したテーブルに対してRLSが即座に有効化されているか**（Supabaseは新規テーブルをRLS無効がデフォルトのため、有効化を忘れると即座に脆弱性になる。他社での実際のインシデントパターンとして確認されている）
- テーブルへの読み書きが`SECURITY DEFINER`のRPC関数経由のみで、テーブル直アクセスになっていないか
- `SECURITY DEFINER`はRLSを完全にバイパスする前提に立って、安全性の実体（＝RPC関数自身のコード）が実際にレビューされているか。「RLSがあるから安全」という誤った前提でレビューが浅くなっていないか
- 全`SECURITY DEFINER`関数で`search_path`が明示的に固定されているか（未固定は既知の権限昇格脆弱性クラス）
- RPC関数が`public`ではなく`private`スキーマに置かれ、`EXECUTE`権限が最小化されているか
- `service_role`キーがクライアントコード（`apps/mobile`側）に混入していないか。Edge Functionsのみで使われているか
- R2の署名付きURL発行がEdge Function経由のサーバーサイドで行われているか。クライアント側での直接署名になっていないか
- 新規・変更されたRPCに対して「他人のIDでは読み書きできない」ことを検証するpgTAPテストが追加されているか
- `auth.uid()`の呼び出しが`(select auth.uid())`の形でラップされ、クエリプランキャッシュが効く書き方になっているか
- 認可判定に`raw_app_metadata`（ユーザー書き込み不可）が使われているか。ユーザーが自由に書き換えられる`raw_user_meta_data`を認可条件に誤用していないか
