import { Pressable, StyleSheet, View } from 'react-native';

import { Badge, BadgeText, CapsuleFigure, Card, ProgressBar, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { formatOwnedOfTotal } from '@/lib/format';

import { completionRatio, missingCount, type Series } from '../types';

export type SeriesCardProps = {
  series: Series;
  onPress: () => void;
};

/**
 * 1シリーズぶんの棚板（PRD §3 棚ビュー: シリーズごとに整列）。
 *
 * アイテムは名前を持たない（PRD §2.3）ため、並ぶのは写真（いまはプレースホルダのカプセル）だけ。
 * 未所持は「全種類数 − 持っている数」ぶんの無名のシルエットとして描く（MRD §5.1）。
 */
export function SeriesCard({ series, onPress }: SeriesCardProps) {
  const owned = series.items.length;
  const ratio = completionRatio(series);
  const missing = missingCount(series);
  const progressLabel = formatOwnedOfTotal(owned, series.totalCount);

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${series.name} ${progressLabel}`} onPress={onPress}>
      <Card padding="lg" style={styles.card}>
        <View style={styles.header}>
          <Text variant="heading" numberOfLines={1} style={styles.name}>
            {series.name}
          </Text>
          <Badge color={series.isCompleted ? 'green' : 'surfaceSunken'}>
            <BadgeText>{series.isCompleted ? 'コンプ済' : progressLabel}</BadgeText>
          </Badge>
        </View>

        {ratio === null ? (
          // 全種類数が未入力のシリーズは分母が無い。進捗バーを出すと嘘になるので出さない。
          <Text variant="caption" color="inkSubtle">
            全何種か未設定
          </Text>
        ) : (
          <ProgressBar value={ratio} color={series.accent} accessibilityLabel={`${series.name}のコンプ進捗`} />
        )}

        {/* 1シリーズのアイテムは数個〜十数個で頭打ちになるため、ここは仮想化せず並べる。
            画面全体のスクロールは ShelfScreen 側の List が仮想化している。 */}
        <View style={styles.items}>
          {series.items.map((item) => (
            <CapsuleFigure key={item.id} color={item.color} size={48} />
          ))}
          {Array.from({ length: missing }, (_, index) => (
            <CapsuleFigure key={`missing-${index}`} color={series.accent} size={48} silhouette />
          ))}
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
    gap: Spacing.sm,
  },
});
