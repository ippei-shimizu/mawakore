import { Pressable, StyleSheet, View } from 'react-native';

import { Badge, BadgeText, Card, Icon, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';

import type { BillingPlan } from '../plans';

export type PlanOptionProps = {
  plan: BillingPlan;
  selected: boolean;
  onSelect: () => void;
};

/**
 * プラン1つぶんの選択肢（PRD §11 / MRD §9.4.2「月額と並べて割引率を明示」）。
 *
 * 選択中は地を `ink` に反転させ、2つ並んだときにどちらを選んでいるかが
 * 色面の差で分かるようにする。**暗い地の上なので文字とアイコンには `inkInverse` 系を明示する。**
 */
export function PlanOption({ plan, selected, onSelect }: PlanOptionProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={`${plan.name} ${plan.priceLabel}`}
      onPress={onSelect}
    >
      <Card background={selected ? 'ink' : 'surfaceRaised'} depth={selected ? 5 : 3} style={styles.card}>
        <Icon
          name={selected ? 'checkmark.circle.fill' : 'circle'}
          size={24}
          color={selected ? 'green' : 'metal'}
        />

        <View style={styles.body}>
          <View style={styles.titleRow}>
            <Text variant="heading" color={selected ? 'inkInverse' : 'ink'}>
              {plan.name}
            </Text>
            {plan.badgeLabel === null ? null : (
              <Badge color="green">
                <BadgeText>{plan.badgeLabel}</BadgeText>
              </Badge>
            )}
          </View>
          <Text variant="title" color={selected ? 'inkInverse' : 'ink'}>
            {plan.priceLabel}
          </Text>
          <Text variant="caption" color={selected ? 'metalLight' : 'inkMuted'}>
            {plan.noteLabel}
          </Text>
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  body: {
    flex: 1,
    gap: Spacing.xs,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
});
