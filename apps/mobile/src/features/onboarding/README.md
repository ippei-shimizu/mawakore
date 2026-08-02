# onboarding

対応: `docs/mawakore-prd.md` §7

初回起動時に看板機能（撮る→切り抜かれる→飾られる→傾けると転がる）を1サイクル体験させる。会員登録は後回しにし、「初回セッション内に1アイテム以上を飾る」をゴールとする。

## 内部構成

```
onboarding/
├── components/
│   ├── capsule-scatter.tsx   ようこそ画面の背景に散らばるカプセルトイ（装飾）
│   ├── emblem.tsx            各画面の主役を収める丸い額縁
│   ├── onboarding-step.tsx   3画面共通の骨格（中央に内容＋下端にインジケータ）
│   └── page-indicator.tsx    「あと何画面か」を示す点
├── welcome-screen.tsx
├── camera-permission-screen.tsx
├── first-item-screen.tsx
└── store.ts                  オンボーディング済みか（未永続化）
```

## 未実装（別issue）

- カメラ権限の実リクエスト。いまは訴求画面のUIのみで、どちらのボタンでも次へ進む
- 「1個目が飾れた」までの実体（撮影→切り抜き→設置）。完了画面は結果の見せ方だけを持つ
- `store.ts`の永続化とアカウント連携
