/**
 * まわコレのデザイントークン。
 *
 * 世界観の根拠は `docs/mawakore-prd.md` §13.1（カプセルの半透明感／原色に近いポップな配色／
 * 玩具・ゲーム筐体系の質感。ぬい日和的なパステルと過度なミニマルは避ける）。
 * 具体的な表現は `mockups/まわコレ App.dc.html` で「確定した方向性」とされている
 * マルチカラー・ネオブルータリズム（太い黒アウトライン＋オフセットの硬い影＋原色ブロック）を採る。
 *
 * 着せ替え（PRD §12）はこのトークンを差し替えることで実現する前提のため、
 * **個別の画面に色・角丸・線幅をハードコードしないこと。**
 */

import { Platform } from 'react-native';

/** 原色ブロックに使うアクセント色。カプセルの色分けにもそのまま使う。 */
export const AccentColors = {
  coral: '#FF6B4A',
  yellow: '#FFD400',
  green: '#7CD98A',
  blue: '#5DB0FF',
  pink: '#C567A0',
  lavender: '#B79BE8',
} as const;

export type AccentColor = keyof typeof AccentColors;

/** アクセント色の一覧。モックデータの色割り当てなど、順に舐めたい場面で使う。 */
export const AccentColorNames = Object.keys(AccentColors) as readonly AccentColor[];

export const Colors = {
  /** アウトライン兼テキストの基本色。ネオブルータリズムの骨格。 */
  ink: '#111111',
  inkMuted: '#6B6455',
  inkSubtle: '#8B8370',
  inkInverse: '#FFFCF4',

  /** 画面地。全画面で共通のソフトクリーム。 */
  background: '#FBF8E8',
  /** 画面地に敷く方眼グリッドの線。 */
  backgroundGrid: '#C9D9AE',

  surface: '#FFF6E4',
  surfaceRaised: '#FFFCF4',
  surfaceSunken: '#F2EBD6',

  /** 未所持アイテムのシルエット（PRD §3 棚ビュー）。 */
  silhouette: '#DCD3BC',

  /** モーダルの背後を覆う膜。 */
  scrim: 'rgba(17, 17, 17, 0.45)',

  /** カプセルの上半分。半透明のプラスチック感を出す（PRD §13.1）。 */
  capsuleShell: 'rgba(253, 251, 245, 0.78)',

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
