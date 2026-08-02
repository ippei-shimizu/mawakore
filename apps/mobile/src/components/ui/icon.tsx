import { SymbolView, type SFSymbol } from 'expo-symbols';
import { StyleSheet, View } from 'react-native';

import { Colors, Radius, type ThemeColor } from '@/constants/theme';

export type IconName = SFSymbol;

export type IconProps = {
  name: IconName;
  size?: number;
  color?: ThemeColor;
  /** SF Symbols のウェイト。ネオブルータリズムに合わせて既定は太め。 */
  weight?: 'regular' | 'semibold' | 'bold' | 'heavy';
};

/**
 * SF Symbols を薄くラップしたアイコン。
 * iOS 17 以上が最低対応（Design Doc §2）のため SF Symbols をそのまま使う。
 * それ以外のプラットフォームでは同じ面積の四角いプレースホルダに落ちる。
 */
export function Icon({ name, size = 20, color = 'ink', weight = 'bold' }: IconProps) {
  return (
    <SymbolView
      name={name}
      size={size}
      weight={weight}
      tintColor={Colors[color]}
      fallback={<View style={[styles.fallback, { width: size, height: size, backgroundColor: Colors[color] }]} />}
    />
  );
}

const styles = StyleSheet.create({
  fallback: {
    borderRadius: Radius.sm,
    opacity: 0.35,
  },
});
