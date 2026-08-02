# ハザードマップ

`mawakore-review`スキルがレビューの深さを決めるための、コードベース領域ごとの危険度。

| 階層 | 領域 | 理由 |
|---|---|---|
| **critical** | `packages/supabase/migrations/`、RLSポリシー、`SECURITY DEFINER`関数 | 権限漏洩は即座に個人情報事故（10代ユーザーを含む） |
| **high** | `apps/mobile/src/features/pit/`（物理演算・60fps）、`apps/mobile/modules/background-removal/`（JSIネイティブ）、`apps/mobile/src/features/billing/`（課金） | 看板機能の品質劣化、ネイティブクラッシュ、課金事故 |
| **medium** | 上記以外の`apps/mobile/src/features/*`（shelf, timeline, account, onboarding, settings等） | 通常のバグ修正で対応可能 |
| **low** | UI微調整、コピー、`apps/mobile/src/components/ui/`のスタイル調整、テーマ | 影響範囲が閲覧に閉じる |

## 使い方

`mawakore-review`の手順2で参照する。階層は**レビューの深さ**を決めるためのものであり、**どのチェックリストを使うか**とは別軸（パスパターンで機械的に決まる。ハザード階層とチェックリスト選定を混同しない）。

チェックリストが存在しない領域（例: `features/billing`はhigh階層だがRLS/Reanimated/JSIいずれのチェックリストにも該当しない）は、「high階層・該当チェックリストなし・慎重な確認を推奨、疑わしければエスカレーション」という扱いにする。

出典: `docs/mawakore-design-doc.md` §5（権限モデル）、`docs/mawakore-prd.md` §14.1（品質基準）
