import { StyleSheet, View } from 'react-native';

import { Card } from '@/components/ui';
import { Radius, type ThemeColor } from '@/constants/theme';

export type EmblemProps = {
  /** 円の直径。画面ごとに主役の大きさが違うため呼び出し側で決める。 */
  size: number;
  background?: ThemeColor;
  children: React.ReactNode;
};

/**
 * 3画面それぞれの主役（ロゴ・カメラアイコン・飾れたカプセルトイ）を収める丸い額縁。
 *
 * カプセルの投入口・筐体のつまみを思わせる真円にしたいだけなので、
 * 枠と影は `Card` に任せて角丸をピルに寄せるだけに留めている。
 */
export function Emblem({ size, background = 'surfaceRaised', children }: EmblemProps) {
  return (
    <Card background={background} depth={5} padding="none" style={[styles.frame, { width: size, height: size }]}>
      <View style={styles.inner}>{children}</View>
    </Card>
  );
}

const styles = StyleSheet.create({
  frame: {
    borderRadius: Radius.pill,
  },
  inner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
