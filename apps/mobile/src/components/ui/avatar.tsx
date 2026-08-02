import { StyleSheet, View } from 'react-native';

import { AccentColors, BorderWidth, Colors, Radius, type AccentColor } from '@/constants/theme';

import { Text } from './text';

export type AvatarProps = {
  /** 表示名。頭の1文字をアイコン代わりに使う。 */
  name: string;
  color?: AccentColor;
  size?: number;
};

/**
 * ユーザーの丸アイコン。
 *
 * 実画像を持てるようになるまでは頭文字で代用する。タイムラインの投稿者と
 * マイページの本人表示の両方から必要になるためここに置いている。
 */
export function Avatar({ name, color = 'blue', size = 40 }: AvatarProps) {
  // 絵文字や結合文字で壊れないよう、コードポイント単位で先頭を取る。
  const initial = Array.from(name)[0] ?? '?';

  return (
    <View
      accessibilityRole="image"
      accessibilityLabel={`${name}のアイコン`}
      style={[styles.root, { width: size, height: size, backgroundColor: AccentColors[color] }]}
    >
      <Text variant="heading" style={{ fontSize: size * 0.44, lineHeight: size * 0.6 }}>
        {initial}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.pill,
    borderWidth: BorderWidth.base,
    borderColor: Colors.ink,
  },
});
