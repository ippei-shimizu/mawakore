# components/ui

デザインシステムの再エクスポート層。**アプリコードは`react-native`のプリミティブやサードパーティUIパッケージを直接importしない**。必ずここを経由する。

- 準拠ルール: `.claude/skills/react-native-skills/rules/imports-design-system-folder.md`
- ボタン等の複合コンポーネントは polymorphic children ではなく compound components（`Button` / `ButtonText` / `ButtonIcon`）で作る: `.claude/skills/react-native-skills/rules/design-system-compound-components.md`

着せ替えテーマ（`docs/mawakore-prd.md` §12）のカラートークン適用点でもある。個別画面に色をハードコードしない。

現時点では中身は空。最初のコンポーネントを追加する際にこのREADMEを更新すること。
