import { StyleSheet, View, type ViewProps } from 'react-native';

import { Colors, Radius } from '@/constants/theme';
import { Text } from '@/components/ui/text';

export type BadgeProps = Omit<ViewProps, 'children'> & {
  label: string;
  backgroundColor?: string;
  textColor?: string;
};

/** ピル型バッジ（進捗・タグ表示用）。文字列専用のため`label`propで受け取る（compound化不要）。 */
export function Badge({
  label,
  style,
  backgroundColor = Colors.light.accentYellow,
  textColor = Colors.light.ink,
  ...props
}: BadgeProps) {
  return (
    <View style={[styles.pill, { backgroundColor, borderColor: textColor }, style]} {...props}>
      <Text weight="extraBold" style={[styles.label, { color: textColor }]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    borderRadius: Radius.pill,
    borderWidth: 2,
    paddingHorizontal: 12,
    paddingVertical: 5,
    alignSelf: 'flex-start',
  },
  label: {
    fontSize: 11,
  },
});
