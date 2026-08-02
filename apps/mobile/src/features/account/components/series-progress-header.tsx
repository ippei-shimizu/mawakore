import { StyleSheet, View } from 'react-native';

import { Badge, BadgeText, Card, ProgressBar, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { completionRatio, missingCount, seriesInvestment, type Series } from '@/features/shelf/types';

import { formatOwnedOfTotal, formatYen } from '@/lib/format';

export type SeriesProgressHeaderProps = {
  series: Series;
};

/**
 * シリーズ詳細の上段：進捗と、単価・投資額（PRD §4, §2.3）。
 *
 * **全種類数が未入力なら進捗バーを出さない。** 全種類数は「分かる人だけ」の任意入力で
 * （PRD §4）、分母が無いのに帯を描くと持っていない量を偽ることになる。
 * `features/shelf/components/series-card.tsx` も同じ判断をしている。
 *
 * 数の併記に単位を付けているのも同じ理由。アイテムは名前を持たない（PRD §2.3）ので
 * 写真から種類数は判定できず、数えられるのは撮った枚数だけ。ダブりを2件として持つ以上
 * （PRD §2.3）、持っている数は自己申告の全種類数を超えうる。
 */
export function SeriesProgressHeader({ series }: SeriesProgressHeaderProps) {
  const owned = series.items.length;
  const ratio = completionRatio(series);
  const missing = missingCount(series);

  return (
    <View style={styles.root}>
      <Card padding="lg" style={styles.card}>
        <View style={styles.head}>
          <Text variant="heading">進捗</Text>
          <Text variant="heading">{formatOwnedOfTotal(owned, series.totalCount)}</Text>
        </View>
        {ratio === null ? (
          <Text variant="caption" color="inkSubtle">
            全何種かは未設定です。分かったときに設定すると、ここに進捗が出ます。
          </Text>
        ) : (
          <ProgressBar value={ratio} color={series.accent} accessibilityLabel={`${series.name}のコンプ進捗`} />
        )}
      </Card>

      <View style={styles.badges}>
        <Badge color="yellow">
          <BadgeText>{`単価 ${formatYen(series.unitPrice)}`}</BadgeText>
        </Badge>
        <Badge color="blue">
          <BadgeText>{`投資額 ${formatYen(seriesInvestment(series))}`}</BadgeText>
        </Badge>
      </View>

      {missing > 0 ? (
        // 公式のラインナップデータを持たない（PRD §4）ので、足りないのが何かは出せない。
        <Text variant="caption" color="inkSubtle">
          {`うすい枠は未所持ぶんが${missing}個。何が足りないかまでは分かりません。`}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    gap: Spacing.md,
    paddingBottom: Spacing.md,
  },
  card: {
    gap: Spacing.md,
  },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
});
