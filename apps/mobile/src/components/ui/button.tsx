import type { PropsWithChildren } from 'react';
import { StyleSheet, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

import { Card } from '@/components/ui/card';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { Colors } from '@/constants/theme';

/**
 * compound components方式のボタン（`.claude/skills/react-native-skills/rules/design-system-compound-components.md`）。
 * `Button`は文字列を直接受け取らない（`<Button>テキスト</Button>`は禁止）。必ず`ButtonText`で包む。
 */
export type ButtonProps = PropsWithChildren<Omit<PressableProps, 'style'>> & {
  backgroundColor?: string;
  style?: StyleProp<ViewStyle>;
};

export function Button({
  children,
  style,
  backgroundColor = Colors.light.accentOrange,
  ...props
}: ButtonProps) {
  return (
    <Pressable {...props}>
      <Card offset="sm" radius="medium" backgroundColor={backgroundColor} style={[styles.content, style]}>
        {children}
      </Card>
    </Pressable>
  );
}

export function ButtonText({ children }: PropsWithChildren) {
  return (
    <Text weight="black" style={styles.text}>
      {children}
    </Text>
  );
}

export function ButtonIcon({ children }: PropsWithChildren) {
  return <>{children}</>;
}

const styles = StyleSheet.create({
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 26,
    paddingVertical: 14,
  },
  text: {
    fontSize: 15,
  },
});
