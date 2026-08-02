import { Pressable, StyleSheet, View } from 'react-native';

import { Badge, BadgeText, CapsuleFigure, Card, ProgressBar, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';

import { UNKNOWN_ITEM_NAME } from '../mock-data';
import { completionRatio, ownedCount, type Series } from '../types';

export type SeriesCardProps = {
  series: Series;
  onPress: () => void;
};

/**
 * 1シリーズぶんの棚板（PRD §3 棚ビュー: シリーズごとに整列）。
 * 未所持はシルエット、進捗は帯とバッジで示す。
 */
export function SeriesCard({ series, onPress }: SeriesCardProps) {
  const owned = ownedCount(series);
  const total = series.totalCount;
  const ratio = completionRatio(series);
  const progressLabel = total === null ? `${owned}個` : `${owned} / ${total}`;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${series.name} ${progressLabel}`}
      onPress={onPress}
    >
      <Card padding="lg" style={styles.card}>
        <View style={styles.header}>
          <Text variant="heading" numberOfLines={1} style={styles.name}>
            {series.name}
          </Text>
          <Badge color={series.isCompleted ? 'green' : 'surfaceSunken'}>
            <BadgeText>{series.isCompleted ? 'コンプ済' : progressLabel}</BadgeText>
          </Badge>
        </View>

        <ProgressBar
          value={ratio}
          color={series.accent}
          accessibilityLabel={`${series.name}のコンプ進捗`}
        />

        {/* アイテムは1シリーズ数個〜十数個で頭打ちになるため、ここは仮想化せず並べる。
            画面全体のスクロールは ShelfScreen 側の List が仮想化している。 */}
        <View style={styles.items}>
          {series.items.map((item) => (
            <View key={item.id} style={styles.item}>
              <CapsuleFigure color={item.color} size={44} silhouette={!item.owned} />
              <Text variant="caption" color={item.owned ? 'inkMuted' : 'inkSubtle'} numberOfLines={2} align="center">
                {item.owned ? item.name : UNKNOWN_ITEM_NAME}
              </Text>
            </View>
          ))}
          {total !== null && total > series.items.length
            ? Array.from({ length: total - series.items.length }, (_, index) => (
                <View key={`unregistered-${index}`} style={styles.item}>
                  <CapsuleFigure color="lavender" size={44} silhouette />
                  <Text variant="caption" color="inkSubtle" align="center">
                    {UNKNOWN_ITEM_NAME}
                  </Text>
                </View>
              ))
            : null}
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  name: {
    flex: 1,
  },
  items: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  item: {
    width: 64,
    alignItems: 'center',
    gap: Spacing.xs,
  },
});
