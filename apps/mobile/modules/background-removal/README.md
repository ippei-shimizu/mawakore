# modules/background-removal（未実装）

`docs/mawakore-design-doc.md` §4.1・§9のPoC対象。Expo Modules API規約（`create-expo-module`）に基づくネイティブモジュールの置き場所。

## 実装前に必ず確認すること

自作の前に、以下の既存OSSパッケージが要件（切り抜き精度・New Architecture対応・EAS Build互換性）を満たすか実機で検証する（工数を大きく左右するため最優先）。

- `react-native-background-remover`（atlj）
- `@jacobjmc/react-native-background-remover`
- `@six33/react-native-bg-removal`

いずれも`VNGenerateForegroundInstanceMaskRequest`（Vision framework、iOS 17+、in-process）を使用。**`VisionKit`の被写体リフト（`ImageAnalysisInteraction`）とは別API**であり、混同しないこと。

## 満たさない場合の自作方針

`npx create-expo-module@latest background-removal` でスキャフォールドし、Swiftで`VNGenerateForegroundInstanceMaskRequest`を呼び出し、`VNInstanceMaskObservation`のマスクをアルファ合成して透過画像を生成する。JS側インターフェースは`src/lib/native/background-removal.ts`から薄くラップする。
