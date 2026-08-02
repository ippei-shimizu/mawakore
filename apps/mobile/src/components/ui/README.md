# components/ui

デザインシステムの実体。**アプリコードは`react-native`のプリミティブやサードパーティUIパッケージを直接importしない**。必ず`@/components/ui`を経由する。

- 準拠ルール: `.claude/skills/react-native-skills/rules/imports-design-system-folder.md`
- ボタン等の複合コンポーネントは polymorphic children ではなく compound components（`Button` / `ButtonText` / `ButtonIcon`）で作る: `.claude/skills/react-native-skills/rules/design-system-compound-components.md`

着せ替えテーマ（`docs/mawakore-prd.md` §12）のカラートークン適用点でもある。個別画面に色をハードコードしない。

## デザインの方向性

**太い黒アウトライン＋ぼかさないオフセット影＋原色ブロック**、地は筐体の塗装を思わせる冷たいグレーのパネル目地。

根拠は PRD §13.1 のみ。「カプセルの半透明感／**原色に近いポップな配色**／**筐体のメタリックな質感**」を採り、「**ぬい日和的なパステル・生成りの優しさ**／過度なミニマル」を避ける。パステルのミント／ラベンダー／ピンクは PRD §12.4 が**有料テーマ「パステル各色」**に割り当てている色域なので、標準テーマでは使わない。

輪郭の作り方は `mockups/` を叩き台にしているが、**配色は踏襲していない**（`mockups/README.md` のとおりモックは案の一つで、実装時は PRD §13 が優先する）。

トークンの実体は `@/constants/theme`。色・余白・角丸・線幅・タイポグラフィはすべてそこから引く。

### 既知の制約: 着せ替えの実行時切り替えはまだできない

各コンポーネントは `StyleSheet.create` にトークンを読み込み時の静的値として焼き込んでいる。着せ替え（PRD §12）を実装する際は、ここを実行時に解決する形（Context経由など）へ変える必要がある。**その変更をこのフォルダの中だけで済ませられるよう、画面側には色を持たせないこと。**

## 収録コンポーネント

| 名前 | 用途 |
|---|---|
| `Screen` | 全画面共通の地（グレー＋パネル目地のグリッド）とセーフエリア |
| `ScreenHeader` / `goBack` | 画面上部の見出しと戻る操作。ネイティブヘッダは使わない |
| `Text` | すべての文字列の入り口。`variant`でタイポグラフィのスケールを選ぶ |
| `Button` / `ButtonText` / `ButtonIcon` | 押下できる原色ブロック。押すと影のぶん沈む |
| `Card` | 太い黒アウトライン＋硬い影の面。画面内のあらゆる箱の基本形 |
| `Badge` / `BadgeText` | 丸ピル型のラベル |
| `SegmentedTabs` | ピル型の排他切り替え。タイムラインの3タブと撮影のモード切り替えが使う |
| `Avatar` | ユーザーの丸アイコン。実画像を持てるまでは頭文字で代用する |
| `CapsuleFigure` | カプセルトイの見立て。未所持のシルエット表示にも使う |
| `ProgressBar` | コンプ進捗の帯 |
| `Icon` | SF Symbols のラッパー |
| `List` | 仮想化された一覧。`ScrollView` + `.map()` の代わりに必ずこれを使う |
| `EmptyState` | 空っぽの一覧に出す案内 |

レイアウトのための素の`View` / `Pressable` / `StyleSheet`は`react-native`から直接使ってよい。ここを経由させたいのは**見た目を持つもの**（文字・色・枠・影）であって、箱の配置そのものではない。

## 追加するときの判断

**2つ以上のfeatureから必要とされて初めてここへ昇格させる。** 1つのfeatureでしか使わないものは`features/*/components/`に置いたままにする（`apps/mobile/AGENTS.md`「コロケーションの原則」）。

文字列を受け取りうるコンポーネントは compound components にする。`title="..."` のような文字列propは、`ScreenHeader`・`EmptyState` のように**見出しが1つしか存在しえない**コンポーネントに限る。
