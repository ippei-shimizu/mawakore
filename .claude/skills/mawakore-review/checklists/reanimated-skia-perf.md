# チェックリスト: Reanimated / Skia パフォーマンス（pit）

対象: `apps/mobile/src/features/pit/**`、Skia/Reanimatedのimportを含む変更。出典: `apps/mobile/AGENTS.md`（pit固有ルール）。

- `runOnJS`ではなく`react-native-worklets`の`scheduleOnRN`が使われているか（Reanimated 4で`runOnJS`は廃止済み）
- worklet内でshared valueを直接destructureしていないか（オブジェクト全体の再代入、または`.modify()`を使っているか）
- render中（コンポーネント本体の実行中）に`.value`の読み書きをしていないか
- Skiaコンポーネントに不要な`createAnimatedComponent`を使っていないか（shared valueはpropとして直接渡せる）
- アイテム数が動的に変化するシーン（pitの物理演算等）で、宣言的（Retained）モードではなくImmediate/Picture APIが検討・採用されているか
- アニメーション対象が`transform`/`opacity`に限定されているか。layout系プロパティ（`width`/`height`/`top`/`left`/`margin`/`padding`）を直接アニメーションしていないか（60fps維持のため）
