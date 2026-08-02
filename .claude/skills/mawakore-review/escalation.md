# エスカレーション条件

以下に該当する変更は、`mawakore-review`のBUG/SUGGESTION判定結果に関わらず、**必ず人間（プロダクトオーナー本人）が最終確認してからマージする**。AIレビューが「問題なし」と判定しても、この一覧に該当すればエスカレーションは独立して発火する。

- `packages/supabase/migrations/`の変更、RLSポリシーの変更、`SECURITY DEFINER`関数の追加・変更
- `apps/mobile/app.json`のネイティブ設定変更（`bundleIdentifier`, `deploymentTarget`等。審査・ビルドに直結し戻しにくい）
- `packages/supabase/functions/`（Edge Functions。RevenueCat Webhook、R2署名URL発行等）の変更
- `docs/`配下（`mawakore-mrd.md`, `mawakore-prd.md`, `mawakore-design-doc.md`）の変更（意思決定そのもの）

## なぜこの一覧か

線引きの基準は「戻せない・直すコストが高いか」。まわコレはテスト基盤が未整備で、ネイティブビルドはApp Store審査を経るため即revertできない。この前提がない以上、不可逆・高コストな変更は保守的に広めにエスカレーション対象へ含めている。

出典: `docs/mawakore-design-doc.md` §5、§9未確定事項
