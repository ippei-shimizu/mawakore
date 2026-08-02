# capture

対応: `docs/mawakore-prd.md` §2

撮影・登録（棚から撮る／とりあえず撮る）、連写モード、ライブラリからの複数選択取り込み、背景切り抜き（`modules/background-removal` を利用）、失敗時の手動トリミングフォールバックを扱う。

## 想定する内部構成

```
capture/
├── components/
├── hooks/
├── api.ts     # 切り抜き済み画像のアップロード（R2署名付きURL経由）
└── types.ts
```

## 関連

- ネイティブ実装は `apps/mobile/modules/background-removal/` を参照
- Vision framework の呼称は `VNGenerateForegroundInstanceMaskRequest`（VisionKit被写体リフトとは別物）
