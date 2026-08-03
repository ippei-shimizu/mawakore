/**
 * まわコレのデザイントークン。
 *
 * 参照元: mockups/まわコレ App.dc.html（「確定した方向性」棚一覧・棚詳細画面）。
 * ネオブルータリズム: 生成りのクリーム背景、太い黒縁、オフセットハードシャドウ、原色アクセント。
 * PRD §13の世界観（カプセルの半透明感・原色に近いポップな配色・玩具/ゲーム筐体系の質感）に沿う。
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    background: '#FBF8E8',
    surface: '#FFFCF4',
    surfaceRaised: '#FFF6E4',
    ink: '#111111',
    text: '#111111',
    textSecondary: '#6B6455',
    textMuted: '#8B8370',
    accentOrange: '#FF6B4A',
    accentYellow: '#FFD400',
    accentGreen: '#7CD98A',
    accentBlue: '#5DB0FF',
    accentPurple: '#B9A8E8',
    backgroundElement: '#FFFCF4',
    backgroundSelected: '#EDE4D0',
  },
  dark: {
    background: '#1E1B14',
    surface: '#2A261C',
    surfaceRaised: '#332E22',
    ink: '#F3EFE3',
    text: '#F3EFE3',
    textSecondary: '#C9C2AE',
    textMuted: '#9C9484',
    accentOrange: '#FF8A6B',
    accentYellow: '#FFDE4D',
    accentGreen: '#8FE49E',
    accentBlue: '#7CC3FF',
    accentPurple: '#C9BCF0',
    backgroundElement: '#2A261C',
    backgroundSelected: '#3A3527',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

/**
 * 'M PLUS Rounded 1c'（@expo-google-fonts/m-plus-rounded-1c）。
 * app.jsonのexpo-fontプラグインでビルド時に埋め込み済み。フォント名はttf内蔵のPostScript名
 * （ファイル名ではない）で、`fc-list`相当の内部name table確認で以下と判明している。
 */
export const Fonts = Platform.select({
  ios: {
    medium: 'RoundedMplus1c-Medium',
    bold: 'RoundedMplus1c-Bold',
    extraBold: 'RoundedMplus1c-ExtraBold',
    black: 'RoundedMplus1c-Black',
  },
  default: {
    medium: 'RoundedMplus1c-Medium',
    bold: 'RoundedMplus1c-Bold',
    extraBold: 'RoundedMplus1c-ExtraBold',
    black: 'RoundedMplus1c-Black',
  },
  web: {
    medium: "'M PLUS Rounded 1c', sans-serif",
    bold: "'M PLUS Rounded 1c', sans-serif",
    extraBold: "'M PLUS Rounded 1c', sans-serif",
    black: "'M PLUS Rounded 1c', sans-serif",
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const Radius = {
  small: 10,
  medium: 16,
  large: 24,
  pill: 999,
} as const;

/** オフセットハードシャドウ（ぼかしなし塗りつぶし影）のオフセット量。components/ui/card.tsx参照。 */
export const ShadowOffset = {
  sm: 2,
  md: 3,
  lg: 5,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
