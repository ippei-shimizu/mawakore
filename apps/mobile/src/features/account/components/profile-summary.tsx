import { Pressable, StyleSheet, View } from 'react-native';

import { Button, ButtonText, Card, Icon, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';

import { formatYen } from '@/lib/format';

import { type CollectionStats } from '../types';

export type ProfileSummaryProps = {
  stats: CollectionStats;
  /** 有料プランか（PRD §11.2）。統計を「簡易のみ／フル」で出し分ける。 */
  isPaidPlan: boolean;
  onOpenSettings: () => void;
  onOpenPlans: () => void;
};

/**
 * マイページ下部の統計と導線。
 *
 * 無料プランで出すのはPRD §11 の「簡易統計」＝**累計投資額とコンプ数**まで。
 * 期間別の推移やシリーズごとの内訳は §11.2 の「詳細統計｜フル」に当たるため、
 * ここでは中身を出さず、何が増えるかだけを示してプランへ送る。
 */
export function ProfileSummary({ stats, isPaidPlan, onOpenSettings, onOpenPlans }: ProfileSummaryProps) {
  return (
    <View style={styles.root}>
      <SummaryRow>
        <Text variant="heading">公開している棚</Text>
        <Text variant="heading">{`${stats.publicShelfCount} / ${stats.shelfCount}`}</Text>
      </SummaryRow>

      <SummaryRow>
        <Text variant="heading">累計投資額</Text>
        <Text variant="heading">{formatYen(stats.totalInvestment)}</Text>
      </SummaryRow>

      <SummaryRow>
        <Text variant="heading">コンプしたシリーズ</Text>
        <Text variant="heading">{`${stats.completedSeriesCount}`}</Text>
      </SummaryRow>

      {isPaidPlan ? null : (
        <Card background="surface" depth={3} style={styles.upsell}>
          <View style={styles.upsellText}>
            <Text variant="heading">くわしい統計を見る</Text>
            <Text variant="body" color="inkMuted">
              月ごとの増え方やシリーズ別の内訳は有料プランで開きます。無料でもここまでの数字はずっと見られます。
            </Text>
          </View>
          <Button variant="yellow" size="sm" onPress={onOpenPlans}>
            <ButtonText>プランを見る</ButtonText>
          </Button>
        </Card>
      )}

      <SummaryRow onPress={onOpenSettings} accessibilityLabel="設定・着せ替えを開く">
        <Text variant="heading">設定・着せ替え</Text>
        <Icon name="chevron.right" size={16} color="inkMuted" />
      </SummaryRow>

      {/* フォロー機能は別issueのため、フォロワー数だけは実データの出どころが無い。
          動いているように見せないよう画面上で断っておく。 */}
      <Text variant="caption" color="inkSubtle" align="center">
        フォロー機能は準備中のため、フォロワー数は仮の値です。
      </Text>
    </View>
  );
}

type SummaryRowProps = {
  onPress?: () => void;
  accessibilityLabel?: string;
  children: React.ReactNode;
};

/** ラベルと値を左右に振り分けた1行。マイページ内でしか使わないのでここに置く。 */
function SummaryRow({ onPress, accessibilityLabel, children }: SummaryRowProps) {
  const row = (
    <Card padding="md" depth={3} style={styles.row}>
      {children}
    </Card>
  );

  if (!onPress) {
    return row;
  }

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel} onPress={onPress}>
      {row}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    gap: Spacing.md,
    paddingTop: Spacing.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  upsell: {
    gap: Spacing.md,
  },
  upsellText: {
    gap: Spacing.xs,
  },
});
