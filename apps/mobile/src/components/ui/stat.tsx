import { StyleSheet, View, type ViewProps } from 'react-native';

import { Spacing } from '@/constants/theme';

import { Text, type TextProps } from './text';

/**
 * 数字＋ラベルの組。プロフィールの統計（PRD §6.1）等に使う。
 * 文字列は `StatValue` / `StatLabel` として渡す
 * （react-native-skills: design-system-compound-components）。
 */
export function Stat({ style, ...rest }: ViewProps) {
  return <View style={[styles.root, style]} {...rest} />;
}

export function StatValue({ variant = 'title', ...rest }: TextProps) {
  return <Text variant={variant} {...rest} />;
}

export function StatLabel({ variant = 'caption', color = 'inkMuted', ...rest }: TextProps) {
  return <Text variant={variant} color={color} {...rest} />;
}

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    gap: Spacing.xs,
  },
});
