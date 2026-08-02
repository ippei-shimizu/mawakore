# lib

機能ドメインに紐付かない基盤コード。

| ファイル | 役割 |
|---|---|
| `format.ts` | 金額・所持数などの表示整形（実装済み） |
| `supabase.ts` | Supabaseクライアントの初期化 |
| `r2.ts` | R2署名付きURLの取得（Edge Function経由。クライアント側で直接署名しない） |
| `analytics.ts` | PostHog初期化 |
| `crash-reporting.ts` | Sentry初期化 |
| `notifications.ts` | Expo Notifications登録 |
| `native/background-removal.ts` | `modules/background-removal` の薄いJSラッパー |

各featureはこれらを直接importせず、必要なら各feature内の`api.ts`/`hooks/`経由で利用する。

`format.ts` 以外はまだ空。
