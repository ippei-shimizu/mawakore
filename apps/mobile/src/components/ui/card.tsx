import type { PropsWithChildren } from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';

import { Colors, Radius, ShadowOffset } from '@/constants/theme';

export type CardProps = PropsWithChildren<ViewProps> & {
  /** オフセットハードシャドウの量。ShadowOffsetトークン参照。 */
  offset?: keyof typeof ShadowOffset;
  radius?: keyof typeof Radius;
  backgroundColor?: string;
  borderColor?: string;
};

/**
 * 太い黒縁＋オフセットハードシャドウ（ぼかしなし塗りつぶし影）を持つカード。
 * RNの`shadow*`/`elevation`はぼかし影のみのため、Viewを2枚重ねる標準的な手法で表現する:
 * 背面に縁色で塗りつぶした矩形を敷き、前面のsurfaceをpaddingRight/paddingBottom分だけ
 * 小さく配置することで、影が右下に「ずれて」見える。
 */
export function Card({
  style,
  children,
  offset = 'md',
  radius = 'medium',
  backgroundColor = Colors.light.surface,
  borderColor = Colors.light.ink,
  ...props
}: CardProps) {
  const offsetPx = ShadowOffset[offset];
  const radiusPx = Radius[radius];

  return (
    <View
      style={[styles.wrapper, { paddingRight: offsetPx, paddingBottom: offsetPx }]}
      {...props}
    >
      <View style={[styles.shadow, { borderRadius: radiusPx, backgroundColor: borderColor }]} />
      <View
        style={[styles.surface, { borderRadius: radiusPx, backgroundColor, borderColor }, style]}
      >
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
  },
  shadow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  surface: {
    borderWidth: 2.5,
  },
});
