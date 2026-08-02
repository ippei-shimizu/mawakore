import { StyleSheet, Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { Colors, Fonts, Typography, type ThemeColor, type TypographyVariant } from '@/constants/theme';

export type TextProps = RNTextProps & {
  /** タイポグラフィのスケール。既定は `body`。 */
  variant?: TypographyVariant;
  /** 文字色のトークン名。既定は `ink`。 */
  color?: ThemeColor;
  align?: 'left' | 'center' | 'right';
};

/**
 * アプリ内のすべての文字列はこのコンポーネントを通す。
 * `react-native` の `Text` を直接importしないこと（react-native-skills: imports-design-system-folder）。
 */
export function Text({ variant = 'body', color = 'ink', align, style, ...rest }: TextProps) {
  return (
    <RNText
      style={[styles.base, Typography[variant], { color: Colors[color] }, align ? { textAlign: align } : null, style]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    fontFamily: Fonts.rounded,
  },
});
