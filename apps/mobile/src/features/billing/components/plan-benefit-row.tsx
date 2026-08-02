import { StyleSheet, View } from 'react-native';

import { Badge, BadgeText, Card, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';

import type { PlanBenefit } from '../plans';

/**
 * 無料/有料の値を並べる列幅。見出し行と各行で必ず同じ値を使うため、
 * ここ1箇所でトークンから組み立てる。
 */
const VALUE_COLUMN_WIDTH = Spacing.xxxl + Spacing.xxl;

/** 切り分け表（PRD §11.2）の見出し行。`List` のヘッダとして各行の上に置く。 */
export function PlanBenefitHeaderRow() {
  return (
    <View style={styles.headerRow}>
      <View style={styles.headerLabel} />
      <Text variant="caption" color="inkSubtle" align="center" style={styles.value}>
        無料
      </Text>
      <Text variant="caption" color="inkSubtle" align="center" style={styles.value}>
        有料
      </Text>
    </View>
  );
}

export type PlanBenefitRowProps = {
  benefit: PlanBenefit;
};

/**
 * 切り分け表の1行（PRD §11.2）。
 *
 * `keptFree` の項目は無料と有料で同じ値になる。**有料でしか使えないように見せてはいけない**
 * （PRD §11.2 の原則: コアループとSNS機能は有料化しない）ため、
 * 「無料のまま」と明示して、差がないことを積極的に伝える。
 */
export function PlanBenefitRow({ benefit }: PlanBenefitRowProps) {
  return (
    <Card background="surfaceRaised" depth={3} padding="md" style={styles.row}>
      <View style={styles.label}>
        <Text variant="heading">{benefit.label}</Text>
        {benefit.keptFree ? (
          <Badge color="green">
            <BadgeText variant="caption">無料のまま</BadgeText>
          </Badge>
        ) : null}
      </View>
      <Text variant="body" color="inkMuted" align="center" style={styles.value}>
        {benefit.free}
      </Text>
      <Text variant="heading" align="center" style={styles.value}>
        {benefit.paid}
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.xs,
  },
  headerLabel: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  label: {
    flex: 1,
    gap: Spacing.xs,
    alignItems: 'flex-start',
  },
  value: {
    width: VALUE_COLUMN_WIDTH,
  },
});
