import { StyleSheet, TextInput, type TextInputProps } from 'react-native';

import { BorderWidth, Colors, Fonts, Radius, Spacing, Typography } from '@/constants/theme';

export type TextFieldProps = Omit<TextInputProps, 'placeholderTextColor' | 'style'> & {
  /** 複数行の本文入力か。既定は1行。 */
  multiline?: boolean;
};

/**
 * 文字入力欄。
 *
 * `@/components/ui` に入力欄がまだ無いため、タイムライン専用としてここに置いている
 * （AGENTS.md「コロケーションの原則」——2つ目のfeatureから必要になった時点で昇格させる）。
 * トークンは `@/constants/theme` から引いているので、昇格させるときは移すだけで済む。
 *
 * この画面では入力はどれも**任意**（PRD §6.3）。キーボードを開かずに投稿を終えられることが
 * ゴールなので、入力欄は主役ではなく、書きたい人のための逃げ道として置く。
 */
export function TextField({ multiline = false, ...rest }: TextFieldProps) {
  return (
    <TextInput
      placeholderTextColor={Colors.inkSubtle}
      multiline={multiline}
      style={[styles.base, multiline ? styles.multiline : null]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    ...Typography.body,
    fontFamily: Fonts.rounded,
    color: Colors.ink,
    backgroundColor: Colors.surfaceRaised,
    borderWidth: BorderWidth.base,
    borderColor: Colors.ink,
    borderRadius: Radius.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
  },
  multiline: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
});
