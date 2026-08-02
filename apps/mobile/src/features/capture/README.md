# capture

対応: `docs/mawakore-prd.md` §2（撮影・登録）、§3（看板機能の1〜3）

撮影・登録（棚から撮る／とりあえず撮る）、連写モード、ライブラリからの複数選択取り込み、背景切り抜き（`modules/background-removal` を利用）、失敗時の手動トリミングフォールバックを扱う。

## 実装済みの範囲（issue #10）

**UI（見た目）の確立まで。** カメラも自動切り抜きも動いていない。

- カメラプレビューが入る領域はプレースホルダ（`expo-camera` は未導入）
- シャッターは `types.ts` の `mockShot()` を返すだけ
- 手動トリミングの枠はドラッグできない（寄せ具合のプリセットで代用）

自動背景切り抜きは Vision framework 連携で、Design Doc §9 で「PoC必須の最大リスク項目」と位置づけられており、既存OSSパッケージの検証も済んでいない（`apps/mobile/modules/background-removal/README.md`）。ネイティブ実装・カメラ接続・R2へのアップロードは別issueで入る。

## 内部構成

```
capture/
├── components/
│   ├── camera-viewfinder.tsx           # カメラ映像が入る領域（プレースホルダ）
│   ├── capture-destination-banner.tsx  # 棚 or 未分類の行き先表示（PRD §2.1）
│   ├── capture-mode-toggle.tsx         # 1枚ずつ / 連写（PRD §2.2）
│   ├── shutter-bar.tsx                 # シャッター・ライブラリ・終了
│   ├── cutout-preview.tsx              # 切り抜き結果と「飾る／直す」（PRD §3）
│   └── crop-frame.tsx                  # 手動トリミングの枠（PRD §3）
├── capture-screen.tsx
├── crop-screen.tsx
└── types.ts                            # 行き先の判定・切り抜き結果の分岐・トリミング枠の値
```

`api.ts`（切り抜き済み画像のR2アップロード）と `hooks/` は、実際の撮影・切り抜きが入るときに追加する。

## 画面としての決定

- 行き先は `/capture?shelfId=...` で決まる（PRD §2.1）。`shelfId` が無い・知らないIDなら未分類として積み上げに入る（PRD §2.4）
- 撮影後の入力はゼロ（PRD §2.3）。名前・入手場所・メモの入力欄は作らない
- 連写は切り抜き結果の確認を挟まない（PRD §2.2「撮影中に切り抜き処理を裏で走らせ、待たせない」）
- 手動トリミングは失敗時のフォールバックであって通常導線ではない（PRD §3）。成功時は「飾る」が主導線で、失敗した回だけ「切り抜きを直す」と入れ替わる

## 関連

- ネイティブ実装は `apps/mobile/modules/background-removal/` を参照
- Vision framework の呼称は `VNGenerateForegroundInstanceMaskRequest`（VisionKit被写体リフトとは別物）
