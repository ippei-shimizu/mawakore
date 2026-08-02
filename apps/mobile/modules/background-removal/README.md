# modules/background-removal（未実装）

`docs/mawakore-design-doc.md` §4.1・§9のPoC対象。Expo Modules API規約（`create-expo-module`）に基づくネイティブモジュールの置き場所。

## 撮影画面（`src/features/capture/`）との関係

撮影・手動トリミングの**UIはissue #10で先に用意してある**が、そこから呼ばれる切り抜きは存在しない。撮影画面のシャッターはモックの結果を返すだけで、`expo-camera` も未導入。このモジュールが実装されるまで、切り抜き結果はプレースホルダのまま。

UIの側は「撮る」と「切り抜き結果を受け取る」の2点を差し替えれば繋がる形にしてある（`src/features/capture/README.md`）。

## 実装前に必ず確認すること

自作の前に、以下の既存OSSパッケージが要件（切り抜き精度・New Architecture対応・EAS Build互換性）を満たすか実機で検証する（工数を大きく左右するため最優先）。

- `react-native-background-remover`（atlj）
- `@jacobjmc/react-native-background-remover`
- `@six33/react-native-bg-removal`

いずれも`VNGenerateForegroundInstanceMaskRequest`（Vision framework、iOS 17+、in-process）を使用。**`VisionKit`の被写体リフト（`ImageAnalysisInteraction`）とは別API**であり、混同しないこと。

## 満たさない場合の自作方針

`npx create-expo-module@latest background-removal` でスキャフォールドし、Swiftで`VNGenerateForegroundInstanceMaskRequest`を呼び出し、`VNInstanceMaskObservation`のマスクをアルファ合成して透過画像を生成する。JS側インターフェースは`src/lib/native/background-removal.ts`から薄くラップする。
