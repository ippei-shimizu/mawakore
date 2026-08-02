# components/ui

デザインシステムの実体。**アプリコードは`react-native`のプリミティブやサードパーティUIパッケージを直接importしない**。必ず`@/components/ui`を経由する。

- 準拠ルール: `.claude/skills/react-native-skills/rules/imports-design-system-folder.md`
- ボタン等の複合コンポーネントは polymorphic children ではなく compound components（`Button` / `ButtonText` / `ButtonIcon`）で作る: `.claude/skills/react-native-skills/rules/design-system-compound-components.md`

着せ替えテーマ（`docs/mawakore-prd.md` §12）のカラートークン適用点でもある。個別画面に色をハードコードしない。

## デザインの方向性

マルチカラー・ネオブルータリズム——**太い黒アウトライン＋ぼかさないオフセット影＋原色ブロック**、地はソフトクリームの方眼。根拠は PRD §13.1（カプセルの半透明感／原色に近いポップな配色／玩具・ゲーム筐体系の質感。ぬい日和的なパステルと過度なミニマルは避ける）と、`mockups/まわコレ App.dc.html` で「確定した方向性」とされている見た目。

トークンの実体は `@/constants/theme`。色・余白・角丸・線幅・タイポグラフィはすべてそこから引く。

## 収録コンポーネント

| 名前 | 用途 |
|---|---|
| `Screen` | 全画面共通の地（クリーム＋方眼グリッド）とセーフエリア |
| `ScreenHeader` / `goBack` | 画面上部の見出しと戻る操作。ネイティブヘッダは使わない |
| `Text` | すべての文字列の入り口。`variant`でタイポグラフィのスケールを選ぶ |
| `Button` / `ButtonText` / `ButtonIcon` | 押下できる原色ブロック。押すと影のぶん沈む |
| `Card` | 太い黒アウトライン＋硬い影の面。画面内のあらゆる箱の基本形 |
| `Badge` / `BadgeText` | 丸ピル型のラベル |
| `PillTabs` | 丸ピルの切り替え（タイムラインの3タブ等） |
| `CapsuleFigure` | カプセルトイの見立て。未所持のシルエット表示にも使う |
| `ProgressBar` | コンプ進捗の帯 |
| `Stat` / `StatValue` / `StatLabel` | 数字＋ラベルの組 |
| `Avatar` | ユーザーの丸アイコン |
| `Icon` | SF Symbols のラッパー |
| `List` | 仮想化された一覧。`ScrollView` + `.map()` の代わりに必ずこれを使う |
| `EmptyState` | 空っぽの一覧に出す案内 |
| `Divider` | 区切り線 |

レイアウトのための素の`View` / `Pressable` / `StyleSheet`は`react-native`から直接使ってよい。ここを経由させたいのは**見た目を持つもの**（文字・色・枠・影）であって、箱の配置そのものではない。

## 追加するときの判断

**2つ以上のfeatureから必要とされて初めてここへ昇格させる。** 1つのfeatureでしか使わないものは`features/*/components/`に置いたままにする（`apps/mobile/AGENTS.md`「コロケーションの原則」）。

文字列を受け取りうるコンポーネントは compound components にする。`title="..."` のような文字列propは、`ScreenHeader`・`EmptyState` のように**見出しが1つしか存在しえない**コンポーネントに限る。
