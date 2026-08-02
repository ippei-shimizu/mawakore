# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v57.0.0/ before writing any code.

---

# コーディング規約（apps/mobile）

## 位置づけと優先順位

このファイルは `apps/mobile` 配下のコードに適用される。矛盾がある場合の優先順位:

**このファイル > `docs/` の設計ドキュメント > `.claude/skills/` 配下の汎用ルール**

skill群（`react-native-skills`, Software Mansionの`react-native-best-practices`）はRN/Expoの汎用ベストプラクティスであり、それらのタスクトリガー条件に該当すれば自動的に参照される。ここに書くのは、(a) mawakore固有の決定、(b) 汎用ルールとdocs/の間の食い違いの是正、の2つだけ。汎用ルールそのものの再掲はしない。

## docs/ の既知の誤り・古い前提

- **`docs/mawakore-design-doc.md` §4.2・§9は「Reanimated 3」を前提にしているが、実際に導入されているのはReanimated 4。Reanimated 4では`runOnJS`が廃止されており、`react-native-worklets`の`scheduleOnRN`を使うこと。** worklet内からJSスレッドの関数を呼ぶ全箇所（ジェスチャーコールバック、`useFrameCallback`、`useAnimatedReaction`等）に影響する。詳細はSoftware Mansionの`react-native-best-practices`スキル `references/multithreading/` 参照。

## ディレクトリ構造ルール

### `src/app/` — ルーティングのみ

ルートファイルは対応する`features/*`のスクリーンコンポーネントへ薄く委譲する。ロジック・UIをここに直接書かない。PRD該当節のコメント（例: 現状の`pit.tsx`, `shelf/index.tsx`にある`// PRD §3 ...`）は委譲後も残す。

実装後に期待する形（現状はplaceholder）:

```tsx
// src/app/(tabs)/pit.tsx
// PRD §3 看板機能: 積み上げビュー
export { PitScreen as default } from '@/features/pit'
```

### `src/features/<domain>/` — 機能ドメイン単位

- `components/` `hooks/` `api.ts` `types.ts` が基本セット。`store.ts`（shelf等、ローカル状態が必要な場合のみ）、`physics/`（pitのみ）、`theme/`（settingsのみ）はfeature固有
- `types.ts`は独立した型グループが1〜2個のうちは1ファイルのままでよい。**独立した型グループが2つ以上になったら`types/`ディレクトリに分割する**
- `api.ts`はSupabase RPC呼び出しのみを持つ。テーブル直アクセスは書かない（Design Doc §5）。返り値の型は`packages/shared`のSupabase生成型を再エクスポートしたものを使う

### コロケーションの原則

**関連するコードは、使う場所のできるだけ近くに置く。複数箇所から必要とされて初めて上位へ昇格させる。** 先回りして共通化・分割しない。

`features/*/components/`内の構成もこの原則に従う:

- 単純なコンポーネント（サブコンポーネント・専用hook・専用styleを持たない）は `components/component-name.tsx` のようにフラットに置く
- 1つのコンポーネントがサブコンポーネント・専用hook・専用の型を伴って複雑になったら、`components/ComponentName/`ディレクトリを作り、本体（`index.tsx`）とその関連物を同じフォルダ内に集約する。**その1コンポーネントだけで使うhookを`features/*/hooks/`に置かない**（`hooks/`はそのfeature内の複数コンポーネントから使われるものだけ）
- これは次項「機能をまたぐ共有コードの置き場所」と同じ考え方をコンポーネント単位に適用したもの——**featureレベルでもコンポーネントレベルでも、昇格は「実際に2箇所以上から必要とされた時」に行う。事前の共通化はしない**

### 機能をまたぐ共有コードの置き場所

`features/*/`同士は互いを直接importしない（片方向）。2つ以上のfeatureから使われるようになったコードは、種類に応じて以下に昇格する（上記コロケーションの原則のfeature間バージョン）。**新しい`src/shared/`のような汎用フォルダは作らない**（何でも置ける場所は結局何も説明しない場所になる）。

| 種類 | 昇格先 |
|---|---|
| UIプリミティブ・デザイントークン適用 | `src/components/ui/` |
| アプリ全体で汎用的なhook（feature非依存） | `src/hooks/`。feature固有のhookは`features/*/hooks/`に留める |
| ドメイン非依存の基盤コード（Supabaseクライアント等） | `src/lib/` |
| モノレポ全体（`packages/supabase`の生成型を含む）で共有する型・定数 | `packages/shared`（Design Doc §8。`apps/mobile`内だけで完結するものはここに置かない） |
| 上記どれにも当てはまらないfeature間の型（例: timelineがshelfのプレビュー型を使う） | 昇格させず、消費側が所有側の`features/<owner>/types`を直接importしてよい（`types.ts`/`api.ts`のみ）。`components/`・`hooks/`のfeatureをまたぐimportは禁止 |

### 命名規則

`src/`配下のファイルはkebab-case（既存の`use-color-scheme.ts`, `use-theme.ts`が実例。Expoコミュニティの慣習に準拠、mawakore固有の独自ルールではない）。コンポーネントのexport名はPascalCase、hookは`useXxx`。

## コンポーネント設計ルール（react-native-skillsから恒久的に守るもの）

以下は`.claude/skills/react-native-skills/rules/`にある35ルールのうち、影響度CRITICAL/HIGHかつmawakore全体に及ぶものだけを明記する。それ以外は個別タスクの内容に応じてskillが自動的に参照される想定。

- **文字列は必ず`<Text>`内に置く**（`rules/rendering-text-in-text-component.md`）。`<View>`直下に生の文字列を置かない
- **falsy値になりうる`&&`での条件描画をしない**（`rules/rendering-no-falsy-and.md`）。`0`や`""`がそのまま描画されクラッシュ・表示崩れの原因になる。三項演算子で明示的に`null`を返す
- **ネイティブ依存を持つパッケージは`apps/mobile/package.json`にも必ず追加する**（`rules/monorepo-native-deps-in-app.md`）。`packages/shared`だけに追加してもautolinkingは効かない
- **UIコンポーネントは`src/components/ui/`経由でのみimportする**（`rules/imports-design-system-folder.md`）
- **文字列を受け取りうるコンポーネントはcompound components方式にする**（`rules/design-system-compound-components.md`）。`Button`/`ButtonText`/`ButtonIcon`のように分ける
- **一覧表示は必ず仮想化する**（`rules/list-performance-virtualize.md`）。`ScrollView`+`.map()`は使わない。FlashList/LegendListを使う
- **ナビゲーションはネイティブ実装を使う**（`rules/navigation-native-navigators.md`）。既に`(tabs)/_layout.tsx`は`NativeTabs`を採用済み。新しいスタック/タブもこれに揃える

## pit / capture 固有ルール（看板機能。品質を妥協しない）

これら2機能は「動けばいい」レベルの実装が致命傷になる（Design Doc §7.2, PRD §14.1）。実装前に必ずSoftware Mansionの`react-native-best-practices`スキル該当箇所を読むこと。

### pit（Skia + Reanimated 4、60fps必須）

- `scheduleOnRN`の件（上記「docs/の既知の誤り」参照）はここで最も効く
- worklet内でshared valueを直接destructureしない。オブジェクト全体を再代入するか`.modify()`を使う。`.value`の読み書きはrender中に行わない
- Skiaコンポーネントはshared valueをpropとして直接受け取れる（`createAnimatedComponent`不要）。アイテム数が動的に変わる物理演算シーンでは宣言的（Retained）モードよりImmediate/Picture APIを検討する
- 60fps維持のためtransform/opacityのみをアニメーションし、layout系プロパティ（width/height/top/left/margin/padding）は触らない
- 傾き検出は、まずReanimated内蔵の`useAnimatedSensor`で足りるか検討してからexpo-sensors経由の実装を判断する（Design Doc §3.1では`expo-sensors`固定だが、`useAnimatedSensor`の方がworklet内で完結し往復コストがない可能性がある。PoCで比較すること）
- 参照: `references/animations/canvas-animations.md`, `references/animations/animations-performance.md`, `references/multithreading/`

### capture（Vision framework、Expo Modules API Swiftラッパー）

- ネイティブモジュールの重い処理（Vision framework呼び出し）はJSスレッド上で同期実行しない。バックグラウンドスレッドで実行し、`CallInvoker::invokeAsync`でJS側に結果を返す
- 自作前に、必ず既存OSSパッケージ（`modules/background-removal/README.md`に記載の3つ）を先に検証する
- 参照: `references/jsi/threading-safety.md`, `references/jsi/calling-js-and-async.md`

## テスト

**ランナーは jest + `jest-expo/ios` プリセット、描画のテストは `@testing-library/react-native`（RNTL）。** `pnpm --filter @mawakore/mobile test` で走る。

- vitestではなくjestにした理由: `jest-expo`がExpoのネイティブモジュールのモックとtransform設定を丸ごと供給するため。vitestだと同等の環境を自前で組む必要がある
- プリセットは`jest-expo/ios`（全プラットフォーム版の`jest-expo`ではない）。最低対応OSがiOS 17でありAndroid/Webは対象外のため、無駄に3倍走らせない
- **`jest-expo` 57系はjest 29系に依存している。** jest 30を入れると`jest-runtime`と`jest-mock`のバージョンがずれて全スイートが起動時に落ちるため、上げないこと
- **RNTL v14の`render`は非同期。** `const { getByText } = await render(<Foo />)` と書く。`screen`シングルトンはこの構成では解決に失敗するため使わない
- **`fireEvent`も同様に非同期。** `await fireEvent.press(...)` にしないと押下による状態更新が反映されず、`act()`の警告とともに後続のテストまで巻き添えで壊れる
- テストファイルは対象と同じ場所に置く（`button.tsx` の隣に `button.test.tsx`）。コロケーションの原則をテストにも適用する

### 何をテストするか

看板機能（pit / capture）の描画品質やネイティブ連携は自動テストでは担保できない。テストで守るのは**仕様がそのまま式になっている箇所**に絞る。

- ドメインのロジック（コンプ進捗の計算、投資額、公開範囲の判定など。PRDの表がそのまま条件になっているもの）
- `components/ui/`の振る舞い（押せる／押せない、compound componentsが子を正しく描画するか）
- 画面がPRDの文言・数値を正しく出しているか（未所持を伏せる、全種類数が未入力なら所持数だけを出す、等）

見た目そのもの（色・影・余白）はスナップショットで固めない。デザイン調整のたびに無意味に落ちるため。

## 見た目の確認

iOSシミュレータが使えない環境では、`npx expo export --platform web` で書き出したものをヘッドレスブラウザで開くと各画面の見た目を確認できる。ただし**タブバーの位置やSF Symbolsはweb版では実機と一致しない**（`NativeTabs`はweb向けの近似描画になり、`expo-symbols`はフォールバックの四角に落ちる）。レイアウト・配色・文言の確認までに留め、最終確認はシミュレータで行うこと。
