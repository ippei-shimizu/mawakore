import { StyleSheet, View } from 'react-native';

import { Badge, BadgeText, Icon, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';

import { destinationLabel, type CaptureDestination } from '../types';

export type CaptureDestinationBannerProps = {
  destination: CaptureDestination;
};

/**
 * 撮ったものがどこへ入るかの表示（PRD §2.1「2つの入り口」）。
 *
 * 撮影後の入力はゼロ（PRD §2.3）なので、行き先を選ぶ機会は**撮る前にしかない**。
 * 「棚から撮る」で来たのか「とりあえず撮る」で来たのかを、撮る前に必ず見えるようにしておく。
 * 未分類でも積み上げには普通に並ぶ（PRD §2.4）ので、未分類側を劣ったものに見せない。
 */
export function CaptureDestinationBanner({ destination }: CaptureDestinationBannerProps) {
  const isShelf = destination.kind === 'shelf';

  return (
    <View style={styles.root}>
      <Badge color={isShelf ? 'blue' : 'metalLight'}>
        <Icon name={isShelf ? 'tray.full.fill' : 'square.3.layers.3d.top.filled'} size={12} />
        <BadgeText>{isShelf ? '棚から撮る' : 'とりあえず撮る'}</BadgeText>
      </Badge>
      <Text variant="label" color="inkMuted" numberOfLines={1} style={styles.label}>
        {destinationLabel(destination)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  label: {
    flex: 1,
  },
});
