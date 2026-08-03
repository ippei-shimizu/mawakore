# components/ui

デザインシステムの再エクスポート層。**アプリコードは`react-native`のプリミティブやサードパーティUIパッケージを直接importしない**。必ずここを経由する。

- 準拠ルール: `.claude/skills/react-native-skills/rules/imports-design-system-folder.md`
- ボタン等の複合コンポーネントは polymorphic children ではなく compound components（`Button` / `ButtonText` / `ButtonIcon`）で作る: `.claude/skills/react-native-skills/rules/design-system-compound-components.md`

着せ替えテーマ（`docs/mawakore-prd.md` §12）のカラートークン適用点でもある。個別画面に色をハードコードしない。

## 現在のコンポーネント

| ファイル | 役割 |
|---|---|
| `text.tsx` | デフォルトフォント（M PLUS Rounded 1c）・テーマ色を適用したTextの再エクスポート層 |
| `view.tsx` | Viewの再エクスポート層 |
| `pressable.tsx` | Pressableの再エクスポート層（`ui-pressable`ルール: TouchableOpacity不使用） |
| `card.tsx` | 太い黒縁＋オフセットハードシャドウを持つカード（Viewを2枚重ねる手法） |
| `badge.tsx` | ピル型バッジ。文字列専用のため`label` propで受け取る |
| `button.tsx` | compound components方式のボタン（`Button` / `ButtonText` / `ButtonIcon`） |

新しいコンポーネントを追加したら、この表を更新すること。
