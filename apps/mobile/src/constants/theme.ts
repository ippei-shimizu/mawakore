/**
 * まわコレのデザイントークン。
 *
 * 唯一の根拠は `docs/mawakore-prd.md` §13.1:
 * - モチーフ: カプセルの半透明感／**原色に近いポップな配色**／**筐体のメタリックな質感**
 * - 避けるもの: **ぬい日和的なパステル・生成りの優しさ**／過度なミニマル
 * - 参考: PlayStation、Nintendo 2001 など玩具・ゲーム筐体系
 *
 * したがって地は生成り・クリームではなく**冷たい金属寄りのグレー**、アクセントは
 * 彩度を落とさない原色に寄せる。パステルのミント／ラベンダー／ピンクは、PRD §12.4 が
 * **有料テーマ「パステル各色」**に割り当てている色域なので、標準テーマでは使わない。
 *
 * 輪郭の作り方（太い黒アウトライン＋ぼかさないオフセット影＋原色ブロック）は
 * `mockups/` を叩き台にしている。ただし `mockups/README.md` のとおりモックは案の一つであり、
 * 配色そのものは踏襲していない。
 *
 * 着せ替え（PRD §12）はこのトークンを差し替えることで実現する前提のため、
 * **個別の画面に色・角丸・線幅をハードコードしないこと。**
 */

import { Platform } from 'react-native';

/**
 * 原色ブロックに使うアクセント色。カプセルの色分けにもそのまま使う。
 * すべて `ink` の文字を載せてWCAG AAを満たす明度に揃えてある（載せる文字色を色ごとに
 * 出し分けずに済ませるため）。新しい色を足すときもこの条件を守ること。
 */
export const AccentColors = {
  coral: '#FF4B2B',
  yellow: '#FFC700',
  green: '#00D26A',
  blue: '#3DA5FF',
  pink: '#FF4FA3',
  violet: '#9A6BFF',
} as const;

export type AccentColor = keyof typeof AccentColors;

/** アクセント色の一覧。モックデータの色割り当てなど、順に舐めたい場面で使う。 */
export const AccentColorNames = Object.keys(AccentColors) as readonly AccentColor[];

export const Colors = {
  /** アウトライン兼テキストの基本色。輪郭の骨格。 */
  ink: '#101014',
  inkMuted: '#5A6070',
  inkSubtle: '#858C9C',
  inkInverse: '#FFFFFF',

  /** 画面地。筐体の塗装を思わせる冷たいグレー（PRD §13.1「筐体のメタリックな質感」）。 */
  background: '#E7EAF2',
  /** 画面地に敷くグリッドの線。筐体のパネル目地の見立て。 */
  backgroundGrid: '#C6CCDC',

  surface: '#F4F6FB',
  surfaceRaised: '#FFFFFF',
  surfaceSunken: '#D6DBE7',

  /** 筐体のメタリックな面。つまみ・投入口まわりの見立てに使う。 */
  metal: '#AFB7C7',
  metalLight: '#DCE1EC',
  metalDark: '#78808F',

  /** 未所持アイテムのシルエット（MRD §5.1: 未所持はシルエット表示）。 */
  silhouette: '#C3C9D8',

  /** モーダルの背後を覆う膜。 */
  scrim: 'rgba(16, 16, 20, 0.45)',

  /** カプセルの上半分。半透明のプラスチック感を出す（PRD §13.1）。 */
  capsuleShell: 'rgba(255, 255, 255, 0.72)',

  ...AccentColors,
} as const;

export type ThemeColor = keyof typeof Colors;

/**
 * 丸ゴシック系のシステムフォントを使う。
 * モックは M PLUS Rounded 1c だが、Webフォントを同梱せずとも
 * iOS の `ui-rounded`（SF Pro Rounded）で同じ手触りが出る。
 */
export const Fonts = Platform.select({
  ios: {
    rounded: 'ui-rounded',
    sans: 'system-ui',
    mono: 'ui-monospace',
  },
  default: {
    rounded: 'normal',
    sans: 'normal',
    mono: 'monospace',
  },
  web: {
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, sans-serif",
    sans: 'system-ui, sans-serif',
    mono: 'ui-monospace, monospace',
  },
});

/** 4pxグリッド。生の数値ではなく必ずこの名前で参照する。 */
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const Radius = {
  sm: 8,
  md: 14,
  lg: 22,
  pill: 999,
} as const;

/** アウトラインの太さ。要素の階層が上がるほど太くする。 */
export const BorderWidth = {
  thin: 2,
  base: 2.5,
  thick: 3,
  heavy: 4,
} as const;

export const Typography = {
  display: { fontSize: 24, fontWeight: '900', lineHeight: 32 },
  title: { fontSize: 19, fontWeight: '900', lineHeight: 26 },
  heading: { fontSize: 16, fontWeight: '800', lineHeight: 22 },
  body: { fontSize: 14, fontWeight: '500', lineHeight: 24 },
  label: { fontSize: 12, fontWeight: '800', lineHeight: 16 },
  caption: { fontSize: 10, fontWeight: '800', lineHeight: 14 },
} as const;

export type TypographyVariant = keyof typeof Typography;

/** 硬いオフセット影のオフセット量。要素の階層に対応する。 */
export type ShadowDepth = 3 | 4 | 5 | 6;

/**
 * ネオブルータリズムの硬いオフセット影。ぼかさない（`shadowRadius: 0`）。
 * Android は同じ表現を再現できないため elevation で近似する（iOSが主対象。Design Doc §2）。
 */
export function hardShadow(depth: ShadowDepth = 4) {
  return {
    shadowColor: Colors.ink,
    shadowOffset: { width: depth, height: depth },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: depth,
  } as const;
}

/** 画面地に敷く方眼グリッドの目の大きさ。 */
export const GridSize = 22;

export const MaxContentWidth = 800;
