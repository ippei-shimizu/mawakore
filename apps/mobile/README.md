# まわコレ（mobile）

Expo（prebuild + dev client）/ React Native アプリ本体。設計判断の背景は `docs/mawakore-design-doc.md` を参照。

## 前提

- Node 20+ / pnpm（リポジトリルートの`package.json`参照）
- Xcode + CocoaPods（iOSシミュレータでの実行に必須。`xcode-select -p`で確認）
- **Expo Goは使用不可**（Expo Modules APIのネイティブモジュールを含むため）。必ずdev clientでビルドする

## セットアップ（初回のみ）

リポジトリルートで実行する（モノレポのため）。

```bash
pnpm install
```

`@shopify/react-native-skia`のpostinstallビルドスクリプトはルートの`package.json`（`pnpm.onlyBuiltDependencies`）で承認済みなので、追加の許可操作は不要。

## iOSシミュレータで動かす

```bash
cd apps/mobile
npx expo prebuild -p ios   # 初回、またはネイティブ依存を変更した後のみ
npx expo run:ios
```

`ios/`は`.gitignore`済み（Continuous Native Generation方式）。ネイティブ設定を変えたら`prebuild`をやり直す。

### ⚠️ ポート8081の競合に注意

**他プロジェクト（例: buzzbase）のMetroサーバーが同じマシンでポート8081を使っている場合、`expo run:ios`が非対話的に実行されるとポート競合を検知しても自動では解決されず、自分のアプリが他プロジェクトのJSバンドルを読み込んでしまうことがある。**

症状: アプリは正しくインストールされる（Info.plistのbundle idも正しい）のに、実行すると別プロジェクトの画面・エラーが表示される。

対処: ポートを明示的に指定する。

```bash
npx expo start --port 8082 &
npx expo run:ios --port 8082
```

すでにアプリがインストール済みで、Metroだけ繋ぎ直したい場合：

```bash
npx expo start --port 8082 &
xcrun simctl openurl booted "exp+mawakore://expo-development-client/?url=http%3A%2F%2Flocalhost%3A8082"
```

着手前に`lsof -nP -i:8081`で先約がないか確認する習慣をつけると事故を防げる。

## 既知のパッチ

`expo-modules-jsi@57.0.4`は、このリポジトリで使っているXcode/Swiftツールチェイン（Xcode 26.3時点）だと`JavaScriptCodable+Date.swift`内の2箇所（`abs(milliseconds)`の曖昧なオーバーロード解決、`.rounded(.towardZero) / 1000.0`の型推論）でビルドが失敗する。`pnpm patch`で最小限のパッチを当てて解消している（`patches/expo-modules-jsi@57.0.4.patch`、ルートの`package.json`の`pnpm.patchedDependencies`で登録）。

パッチ適用後にビルドが変わらない場合、CocoaPodsが古いパスをキャッシュしていることがあるため、`cd ios && pod install`を再実行してから`expo run:ios`をやり直す。

## Typecheck

```bash
pnpm --filter @mawakore/mobile run typecheck
# またはリポジトリルートから全パッケージ一括
pnpm run typecheck
```

## ディレクトリ構成

`docs/`配下のPRD/Design Docに対応した機能ドメイン単位の構成。詳細は各ディレクトリの`README.md`を参照。

```
src/
├── app/          # Expo Router（ルーティングのみ）
├── features/     # 機能ドメイン（onboarding, capture, pit, shelf, timeline, account, billing, settings）
├── components/ui/ # デザインシステム再エクスポート層
├── lib/          # Supabaseクライアント等の基盤コード
├── hooks/
└── constants/

modules/          # Expo Modules API（背景切り抜きネイティブモジュール、未実装）
```
