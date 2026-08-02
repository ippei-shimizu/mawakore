import { StyleSheet, View } from 'react-native';

import { Badge, BadgeText, Card, CapsuleFigure, Icon, Text } from '@/components/ui';
import { BorderWidth, Colors, Radius, Spacing } from '@/constants/theme';

import type { CaptureMode } from '../types';

export type CameraViewfinderProps = {
  mode: CaptureMode;
  /** 連写でここまでに撮った枚数。0 のあいだは出さない。 */
  shotCount: number;
};

/**
 * カメラプレビューが入る領域。
 *
 * **本物のプレビューは出していない。** `expo-camera` はまだ入れておらず、
 * カメラ起動・自動切り抜き（Vision framework）はDesign Doc §9でPoC必須とされた
 * 最大リスク項目のため別issueで扱う（`apps/mobile/modules/background-removal/README.md`）。
 * ここで確定させるのは、撮る前にユーザーが見る枠・案内・行き先の見え方だけ。
 *
 * 地を `ink` にしているのは、実物のカメラ映像が来たときに周囲のUIとの明度差が
 * 変わらないようにするため。暗い地の上なので文字とアイコンは `inkInverse` を明示する。
 */
export function CameraViewfinder({ mode, shotCount }: CameraViewfinderProps) {
  return (
    <Card background="ink" depth={5} padding="none" style={styles.root}>
      <View style={styles.corners} pointerEvents="none">
        <View style={[styles.corner, styles.topLeft]} />
        <View style={[styles.corner, styles.topRight]} />
        <View style={[styles.corner, styles.bottomLeft]} />
        <View style={[styles.corner, styles.bottomRight]} />
      </View>

      <View style={styles.center}>
        <CapsuleFigure color="yellow" size={72} silhouette rotation={-8} />
        <Text variant="heading" color="inkInverse" align="center">
          枠のまんなかに置いて撮る
        </Text>
        <Text variant="caption" color="metal" align="center">
          背景はあとから自動で抜きます
        </Text>
      </View>

      <View style={styles.status}>
        <Badge color="surfaceRaised">
          <Icon name={mode === 'burst' ? 'square.stack.3d.up.fill' : 'camera.fill'} size={12} color="inkMuted" />
          <BadgeText color="inkMuted">{mode === 'burst' ? '連写' : '1枚ずつ'}</BadgeText>
        </Badge>
        {shotCount > 0 ? (
          <Badge color="green">
            <BadgeText>{`${shotCount}個 飾りました`}</BadgeText>
          </Badge>
        ) : null}
      </View>

      {/* カメラ未接続であることを画面上でも分かるようにしておく（このissueはUIの確立まで）。 */}
      <View style={styles.note}>
        <Text variant="caption" color="metal" align="center">
          カメラは未接続（見た目を確認するためのプレースホルダ）
        </Text>
      </View>
    </Card>
  );
}

const CORNER_SIZE = Spacing.xxl;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  corners: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    margin: Spacing.lg,
  },
  corner: {
    position: 'absolute',
    width: CORNER_SIZE,
    height: CORNER_SIZE,
    borderColor: Colors.inkInverse,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderTopWidth: BorderWidth.heavy,
    borderLeftWidth: BorderWidth.heavy,
    borderTopLeftRadius: Radius.md,
  },
  topRight: {
    top: 0,
    right: 0,
    borderTopWidth: BorderWidth.heavy,
    borderRightWidth: BorderWidth.heavy,
    borderTopRightRadius: Radius.md,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: BorderWidth.heavy,
    borderLeftWidth: BorderWidth.heavy,
    borderBottomLeftRadius: Radius.md,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: BorderWidth.heavy,
    borderRightWidth: BorderWidth.heavy,
    borderBottomRightRadius: Radius.md,
  },
  center: {
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.xxl,
  },
  status: {
    position: 'absolute',
    top: Spacing.xl,
    left: Spacing.xl,
    right: Spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  note: {
    position: 'absolute',
    left: Spacing.xl,
    right: Spacing.xl,
    bottom: Spacing.xl,
  },
});
