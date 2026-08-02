# エスカレーション条件

以下に該当する変更は、`mawakore-review`のBUG/SUGGESTION判定結果に関わらず、**必ず人間（プロダクトオーナー本人）が最終確認してからマージする**。AIレビューが「問題なし」と判定しても、この一覧に該当すればエスカレーションは独立して発火する。

- `packages/supabase/migrations/`の変更、RLSポリシーの変更、`SECURITY DEFINER`関数の追加・変更
- `apps/mobile/app.json`のネイティブ設定変更（`bundleIdentifier`, `deploymentTarget`等。審査・ビルドに直結し戻しにくい）
- `packages/supabase/functions/`（Edge Functions。RevenueCat Webhook、R2署名URL発行等）の変更
- `docs/`配下（`mawakore-mrd.md`, `mawakore-prd.md`, `mawakore-design-doc.md`）の変更（意思決定そのもの）

## なぜこの一覧か

カウシェの事例（AI DevEx Conference 2026）が線引きの参考になっている。彼らがAI承認だけでの自動マージを許容しない領域は「戻せない・直すコストが高い」もの（DBスキーマ、Proto定義、認証・決済フロー）に限定されていた。まわコレはカウシェの前提（trunk-based development・即revert可能・テスト基盤が原則化済み）を満たしていないため、この一覧はカウシェより広め・保守的に設定している。

出典: `docs/mawakore-design-doc.md` §5、§9未確定事項
