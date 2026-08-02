# settings

対応: `docs/mawakore-prd.md` §12（着せ替え）, §9（フィードバック）, §8（レビュー訴求）

アプリ設定、着せ替えテーマ（閲覧者の設定に従う。他人の画面には影響しない）、フィードバック送信、レビュー訴求のトリガー管理。

着せ替えはカラートークンの差し替えで実現し、個別画面に色をハードコードしない（`docs/mawakore-prd.md` §12.5）。トークンの適用点は `src/components/ui/` と `src/constants/theme.ts`。

## 内部構成

```
settings/
├── settings-screen.tsx   # 設定メニュー（着せ替え・アカウント・安全機能・規約の入口）
├── themes-screen.tsx     # 着せ替えテーマ一覧
├── components/           # 上記2画面それぞれの行
└── theme/themes.ts       # テーマのカタログとプラン別の解放判定
```

## いまの実装範囲（issue #14）

テーマ一覧の**見た目とロックの見え方まで**。実際の切り替えは入っていない。

- 選択状態は `themes-screen.tsx` のローカルstateのみ。端末への保存もサーバー連携も無い
- **選んでも画面の色は変わらない。** `src/components/ui/` の各コンポーネントがトークンを
  `StyleSheet.create` に静的に焼き込んでいるため実行時に差し替えられない
  （`src/components/ui/README.md`「既知の制約」）。その解消は別issue
- プランの状態は `features/billing/plan-state.ts` が所有する。ここで独自に持たない（マイページの訴求とテーマの解放判定が食い違うため）。RevenueCat連携（PRD §11）は別issue
- テーマのラインナップは PRD §12.4 の表に沿った暫定カタログ。初期リリースのテーマ数は PRD §12.6 で未確定
