import { StyleSheet, View } from 'react-native';

import { AccentColors, BorderWidth, Colors, Radius, type AccentColor } from '@/constants/theme';

import { Text } from './text';

export type AvatarProps = {
  /** 表示名。先頭1文字をアイコン代わりに使う。 */
  name: string;
  color?: AccentColor;
  size?: number;
};

/** ユーザーの丸アイコン。実画像が入るまでは頭文字で代用する。 */
export function Avatar({ name, color = 'blue', size = 40 }: AvatarProps) {
  const initial = Array.from(name)[0] ?? '?';

  return (
    <View
      accessibilityRole="image"
      accessibilityLabel={`${name}のアイコン`}
      style={[
        styles.root,
        { width: size, height: size, borderRadius: Radius.pill, backgroundColor: AccentColors[color] },
      ]}
    >
      <Text variant="heading" style={{ fontSize: size * 0.45, lineHeight: size * 0.6 }}>
        {initial}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: BorderWidth.base,
    borderColor: Colors.ink,
  },
});
