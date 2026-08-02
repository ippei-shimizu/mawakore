# pit（積み上げビュー）★看板機能

対応: `docs/mawakore-prd.md` §3、`docs/mawakore-design-doc.md` §4.2

物理演算＋ジャイロ連動＋ハプティクス。**60fps必須**。React Native Skia + Reanimated worklet内で自作の簡易物理演算（円/矩形の衝突判定＋重力）を行う。Matter.js等の汎用剛体エンジンは不採用（`docs/mawakore-design-doc.md` §10参照）。

## 現状（issue #11 まで）

**静的レイアウトのみ**。Skia・Reanimatedはまだ入れていない（PoC前に入れないため）。

```
pit/
├── items.ts        # 積み上げに並べるアイテムの収集（未分類含む全アイテム。PRD §1, §2.4）
├── layout.ts       # アイテムidから決まる決定的な配置。物理演算の代わり
└── components/
    ├── pit-bin.tsx   # 積み上がった箱
    └── tilt-hint.tsx # 「かたむけるとジャラっと転がる」案内
```

アイテムのデータは `features/shelf/mock-data.ts` から読む（コレクションデータの唯一のモック供給元）。

## 想定する内部構成（物理演算の実装後）

```
pit/
├── components/     # Skia Canvas・アイテム描画
├── hooks/          # DeviceMotion購読、物理演算ループ（useFrameCallback）
└── physics/        # 衝突判定・重力の純粋関数（空間分割でO(n^2)を回避する）
```

## 未検証（着手前PoC必須）

- アイテム数上限と60fps維持の実測（低スペック機を含む）
- 衝突判定のグリッド分割設計
