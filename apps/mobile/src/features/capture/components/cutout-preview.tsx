import { StyleSheet, View } from 'react-native';

import { Badge, BadgeText, Button, ButtonIcon, ButtonText, Card, CapsuleFigure, Icon, Text } from '@/components/ui';
import { BorderWidth, Colors, Radius, Spacing } from '@/constants/theme';

import { primaryActionFor, type CapturedShot } from '../types';

export type CutoutPreviewProps = {
  shot: CapturedShot;
  /** そのまま飾る。撮影後の入力はゼロ（PRD §2.3）なので、これで登録が完了する。 */
  onPlace: () => void;
  /** 手動トリミングへ（PRD §3: 切り抜き失敗時のフォールバック。必須）。 */
  onCrop: () => void;
};

/**
 * 自動切り抜きの結果を見せて「飾る／直す」を選ばせる（PRD §3）。
 *
 * **切り抜きは行っていない。** Vision framework 連携はDesign Doc §9でPoC必須とされた
 * 別issueの範囲で、ここに出ているのは切り抜き済み写真の位置に入るプレースホルダ。
 * 透過の市松模様を敷いているのは、背景が「抜けている」ことが結果画面の主役だから。
 */
export function CutoutPreview({ shot, onPlace, onCrop }: CutoutPreviewProps) {
  const isFailed = shot.cutout === 'failed';
  const primary = primaryActionFor(shot.cutout);

  return (
    <Card style={styles.root}>
      <Badge color={isFailed ? 'yellow' : 'green'}>
        <Icon name={isFailed ? 'exclamationmark.triangle.fill' : 'checkmark.circle.fill'} size={12} />
        <BadgeText>{isFailed ? 'うまく切り抜けませんでした' : '背景を切り抜きました'}</BadgeText>
      </Badge>

      <View style={styles.stage}>
        <TransparencyChecker />
        <CapsuleFigure color={shot.color} size={CAPSULE_SIZE} rotation={-6} />
      </View>

      <Text variant="body" color="inkMuted" align="center">
        {isFailed
          ? '残したいところを枠で囲むと、きれいに飾れます。'
          : 'このまま飾れます。気になるところがあれば直せます。'}
      </Text>

      <View style={styles.actions}>
        <Button
          variant={primary === 'place' ? 'green' : 'neutral'}
          size="lg"
          onPress={onPlace}
          style={styles.action}
        >
          <ButtonIcon>
            <Icon name="sparkles" size={16} />
          </ButtonIcon>
          <ButtonText>これでよければ飾る</ButtonText>
        </Button>
        <Button
          variant={primary === 'crop' ? 'yellow' : 'neutral'}
          size="md"
          onPress={onCrop}
          style={styles.action}
        >
          <ButtonIcon>
            <Icon name="crop" size={15} />
          </ButtonIcon>
          <ButtonText>切り抜きを直す</ButtonText>
        </Button>
      </View>
    </Card>
  );
}

const STAGE_SIZE = Spacing.xxxl * 4;
const CELL_SIZE = Spacing.xl;
const CELLS_PER_SIDE = STAGE_SIZE / CELL_SIZE;
const CELL_INDEXES = Array.from({ length: CELLS_PER_SIDE * CELLS_PER_SIDE }, (_, index) => index);
const CAPSULE_SIZE = Spacing.xxxl * 2;

/**
 * 透過を示す市松模様。画像編集ソフトの慣習をそのまま借りている。
 * 装飾であって操作対象ではないので、読み上げからも外す（`Screen` のグリッドと同じ扱い）。
 */
function TransparencyChecker() {
  return (
    <View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.checker}
    >
      {CELL_INDEXES.map((index) => {
        const row = Math.floor(index / CELLS_PER_SIDE);
        const column = index % CELLS_PER_SIDE;
        const isDark = (row + column) % 2 === 1;

        return <View key={index} style={[styles.cell, isDark ? styles.cellDark : null]} />;
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    gap: Spacing.lg,
  },
  stage: {
    width: STAGE_SIZE,
    height: STAGE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: BorderWidth.base,
    borderColor: Colors.ink,
    borderRadius: Radius.md,
    overflow: 'hidden',
  },
  checker: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    backgroundColor: Colors.surfaceRaised,
  },
  cellDark: {
    backgroundColor: Colors.surfaceSunken,
  },
  actions: {
    alignSelf: 'stretch',
    gap: Spacing.sm,
  },
  action: {
    alignSelf: 'stretch',
  },
});
