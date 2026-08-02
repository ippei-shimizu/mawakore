import { Pressable, ScrollView, StyleSheet } from 'react-native';

import { AccentColors, BorderWidth, Colors, Radius, Spacing, hardShadow, type AccentColor } from '@/constants/theme';

import { Text } from './text';

export type PillTabItem<T extends string> = { value: T; label: string };

export type PillTabsProps<T extends string> = {
  items: readonly PillTabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  color?: AccentColor;
  accessibilityLabel?: string;
};

/**
 * 丸ピルの切り替え。タイムラインの「フォロー中／新着／さがす」（PRD §6.2）等に使う。
 * 項目数は数個なので横スクロールで足り、仮想化は不要。
 */
export function PillTabs<T extends string>({
  items,
  value,
  onChange,
  color = 'yellow',
  accessibilityLabel,
}: PillTabsProps<T>) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
      contentContainerStyle={styles.content}
    >
      {items.map((item) => {
        const selected = item.value === value;
        return (
          <Pressable
            key={item.value}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            onPress={() => onChange(item.value)}
            style={[
              styles.pill,
              selected
                ? { backgroundColor: AccentColors[color], ...hardShadow(3) }
                : { backgroundColor: Colors.surfaceRaised },
            ]}
          >
            <Text variant="label" color={selected ? 'ink' : 'inkMuted'}>
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xs,
  },
  pill: {
    borderWidth: BorderWidth.base,
    borderColor: Colors.ink,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
  },
});
