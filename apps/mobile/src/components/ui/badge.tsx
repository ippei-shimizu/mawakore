import { StyleSheet, View, type ViewProps } from 'react-native';

import { BorderWidth, Colors, Radius, Spacing, type ThemeColor } from '@/constants/theme';

import { Text, type TextProps } from './text';

export type BadgeProps = ViewProps & {
  /** 背景に使うトークン名。既定は `surfaceRaised`。 */
  color?: ThemeColor;
};

/**
 * 丸ピル型のラベル。文字列は `BadgeText` として渡す
 * （react-native-skills: design-system-compound-components）。
 */
export function Badge({ color = 'surfaceRaised', style, ...rest }: BadgeProps) {
  return <View style={[styles.base, { backgroundColor: Colors[color] }, style]} {...rest} />;
}

export function BadgeText({ variant = 'label', ...rest }: TextProps) {
  return <Text variant={variant} {...rest} />;
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: Spacing.xs,
    borderWidth: BorderWidth.base,
    borderColor: Colors.ink,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.xs + 2,
    paddingHorizontal: Spacing.md,
  },
});
