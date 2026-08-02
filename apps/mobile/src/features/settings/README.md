# settings

対応: `docs/mawakore-prd.md` §12（着せ替え）, §9（フィードバック）, §8（レビュー訴求）

アプリ設定、着せ替えテーマ（閲覧者の設定に従う。他人の画面には影響しない）、フィードバック送信、レビュー訴求のトリガー管理。

着せ替えはカラートークンの差し替えで実現し、個別画面に色をハードコードしない（`docs/mawakore-prd.md` §12.5）。トークンの適用点は `src/components/ui/` と `src/constants/theme.ts`。

## 想定する内部構成

```
settings/
├── components/
├── theme/          # テーマ定義・切り替えロジック
└── hooks/
```
