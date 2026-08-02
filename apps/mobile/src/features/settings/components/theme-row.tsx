import { Pressable, StyleSheet, View } from 'react-native';

import { Badge, BadgeText, Card, Icon, Text } from '@/components/ui';
import { BorderWidth, Colors, Radius, Spacing } from '@/constants/theme';

import type { ThemeDefinition } from '../theme/themes';

export type ThemeRowProps = {
  theme: ThemeDefinition;
  /** そのプランで選べるか（PRD §12.3）。false ならロックの見た目にする。 */
  unlocked: boolean;
  selected: boolean;
  /** ロック済みならプラン案内へ、解放済みなら選択へ。行き先は一覧側が決める。 */
  onPress: () => void;
};

/**
 * テーマ一覧の1行（PRD §12.3 無料ユーザーへの見せ方）。
 *
 * ロック済みでも押せる状態のままにしてあるのは、PRD §12.3 が
 * 「タップでプラン案内へ導線をつなぐ」と定めているため。押せなくすると導線が死ぬ。
 * 選べないことは鍵アイコンと「有料」バッジ、プレビューの減光で示す。
 */
export function ThemeRow({ theme, unlocked, selected, onPress }: ThemeRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      testID={`theme-row-${theme.id}`}
      onPress={onPress}
    >
      <Card padding="md" depth={3} style={styles.card}>
        <ThemeSwatch theme={theme} dimmed={!unlocked} />

        <View style={styles.body}>
          <View style={styles.titleRow}>
            <Text variant="heading" numberOfLines={1} style={styles.name}>
              {theme.name}
            </Text>
            {theme.limited === true ? (
              <Badge color="violet">
                <BadgeText>期間限定</BadgeText>
              </Badge>
            ) : null}
          </View>
          <Text variant="caption" color="inkMuted">
            {theme.description}
          </Text>
        </View>

        <ThemeRowStatus unlocked={unlocked} selected={selected} />
      </Card>
    </Pressable>
  );
}

/** 右端の状態表示。ロック → 選択中 → 何も出さない、の3状態しかない。 */
function ThemeRowStatus({ unlocked, selected }: { unlocked: boolean; selected: boolean }) {
  if (!unlocked) {
    return (
      <Badge color="surfaceSunken">
        <Icon name="lock.fill" size={12} color="inkMuted" />
        <BadgeText color="inkMuted">有料</BadgeText>
      </Badge>
    );
  }

  if (selected) {
    return (
      <Badge color="green">
        <Icon name="checkmark" size={12} />
        <BadgeText>選択中</BadgeText>
      </Badge>
    );
  }

  return null;
}

/**
 * テーマの色見本。地・面・アクセントの3色を積んで、そのテーマの明度と色みだけを伝える。
 * 色は `ThemeDefinition.preview` が持つ（テーマ固有の色である理由は `theme/themes.ts` のコメント参照）。
 */
function ThemeSwatch({ theme, dimmed }: { theme: ThemeDefinition; dimmed: boolean }) {
  return (
    <View
      style={[styles.swatch, dimmed ? styles.swatchDimmed : null]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {theme.preview.map((color) => (
        <View key={color} style={[styles.swatchBand, { backgroundColor: color }]} />
      ))}
    </View>
  );
}

const SwatchSize = Spacing.xxxl;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  swatch: {
    width: SwatchSize,
    height: SwatchSize,
    borderWidth: BorderWidth.thin,
    borderColor: Colors.ink,
    borderRadius: Radius.sm,
    overflow: 'hidden',
  },
  swatchDimmed: {
    opacity: 0.45,
  },
  swatchBand: {
    flex: 1,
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
  name: {
    flexShrink: 1,
  },
});
