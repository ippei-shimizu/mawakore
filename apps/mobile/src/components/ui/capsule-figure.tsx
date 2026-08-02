import { StyleSheet, View } from 'react-native';

import { AccentColors, BorderWidth, Colors, type AccentColor } from '@/constants/theme';

export type CapsuleFigureProps = {
  color: AccentColor;
  size?: number;
  /** 未所持アイテムの表示（PRD §3 棚ビュー）。中身を伏せた影だけの状態にする。 */
  silhouette?: boolean;
  /** 何度か傾けて置く。積み上げ・棚での「無造作に置かれた」感じを出す。 */
  rotation?: number;
};

/**
 * カプセルトイの見立て。切り抜き写真が入るまでのプレースホルダを兼ねる。
 *
 * 上半分を半透明の乳白シェル、下半分を原色にすることで
 * PRD §13.1 の「カプセルの半透明感／原色に近いポップな配色」を素の View だけで表現する
 * （SVGライブラリを足さずに済ませるため）。
 */
export function CapsuleFigure({ color, size = 48, silhouette = false, rotation = 0 }: CapsuleFigureProps) {
  const half = size / 2;

  return (
    <View
      accessibilityRole="image"
      accessibilityLabel={silhouette ? '未所持のカプセルトイ' : 'カプセルトイ'}
      style={[
        styles.base,
        {
          width: size,
          height: size,
          borderRadius: half,
          borderWidth: silhouette ? BorderWidth.thin : BorderWidth.base,
          borderColor: silhouette ? Colors.inkSubtle : Colors.ink,
          borderStyle: silhouette ? 'dashed' : 'solid',
          transform: [{ rotate: `${rotation}deg` }],
        },
      ]}
    >
      <View
        style={[
          styles.half,
          {
            height: half,
            backgroundColor: silhouette ? Colors.silhouette : Colors.capsuleShell,
          },
        ]}
      />
      <View
        style={[
          styles.half,
          {
            height: half,
            backgroundColor: silhouette ? Colors.silhouette : AccentColors[color],
          },
        ]}
      />
      <View style={[styles.seam, { top: half - 1, opacity: silhouette ? 0.25 : 1 }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
  },
  half: {
    width: '100%',
  },
  seam: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: Colors.ink,
  },
});
