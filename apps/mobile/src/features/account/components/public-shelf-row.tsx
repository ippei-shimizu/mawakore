import { Pressable, StyleSheet, View } from 'react-native';

import { Badge, BadgeText, Card, Icon, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { shelfItemCount, type Shelf } from '@/features/shelf/types';

export type PublicShelfRowProps = {
  shelf: Shelf;
  onPress: () => void;
};

/**
 * 公開棚の1行（PRD §6.1「プロフィールは公開棚のショールームを兼ねる」）。
 *
 * ここに並ぶのは公開設定の棚だけ。非公開の棚は他の人に見えないので、
 * ショールームとしての見え方を確かめられるよう自分のマイページでも出さない。
 */
export function PublicShelfRow({ shelf, onPress }: PublicShelfRowProps) {
  const itemCount = shelfItemCount(shelf);

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${shelf.name}を開く`} onPress={onPress}>
      <Card padding="lg" depth={3} style={styles.card}>
        <View style={styles.body}>
          <Text variant="heading" numberOfLines={1}>
            {shelf.name}
          </Text>
          <Text variant="caption" color="inkMuted">
            {`${itemCount}個 ・ ${shelf.series.length}シリーズ`}
          </Text>
        </View>
        <Badge color={shelf.accent}>
          <BadgeText>公開中</BadgeText>
        </Badge>
        <Icon name="chevron.right" size={16} color="inkMuted" />
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  body: {
    flex: 1,
    gap: Spacing.xs,
  },
});
