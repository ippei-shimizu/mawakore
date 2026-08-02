import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';

import { BorderWidth, Colors, Radius, Spacing, hardShadow } from '@/constants/theme';

import { Icon, type IconName } from './icon';
import { Text } from './text';

export type SegmentedTabItem<T extends string> = {
  value: T;
  label: string;
  /** 見出しに添えるアイコン。無くてもよい。 */
  icon?: IconName;
  /** 読み上げ用の補足。選ぶと何が変わるかを一文で。 */
  hint?: string;
};

export type SegmentedTabsProps<T extends string> = {
  items: readonly SegmentedTabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  accessibilityLabel?: string;
  style?: ViewStyle;
};

/**
 * ピル型の排他切り替え。タイムラインの3タブ（PRD §6.2）と撮影のモード切り替え（PRD §2.2）が
 * 同じ形を必要としたため、`components/ui` へ昇格させたもの
 * （AGENTS.md「2箇所以上から必要とされた時に昇格させる」）。
 *
 * 項目は等幅にする。どれも同格の入り口であることを見せるためで、
 * タイムラインでは「新着」「さがす」がフォロワーゼロのユーザーが発見される唯一の経路であり、
 * 「フォロー中」の付属物のように見せてはいけない。
 *
 * 選択中は地が `ink`（ほぼ黒）になるので、文字色は必ず反転させること。
 */
export function SegmentedTabs<T extends string>({
  items,
  value,
  onChange,
  accessibilityLabel,
  style,
}: SegmentedTabsProps<T>) {
  return (
    <View accessibilityRole="tablist" accessibilityLabel={accessibilityLabel} style={[styles.root, style]}>
      {items.map((item) => {
        const isSelected = item.value === value;

        return (
          <Pressable
            key={item.value}
            accessibilityRole="tab"
            accessibilityState={{ selected: isSelected }}
            accessibilityLabel={item.label}
            accessibilityHint={item.hint}
            onPress={() => onChange(item.value)}
            style={[styles.tab, isSelected ? styles.tabSelected : null]}
          >
            {item.icon === undefined ? null : (
              <Icon name={item.icon} size={14} color={isSelected ? 'inkInverse' : 'inkMuted'} />
            )}
            <Text variant="label" align="center" color={isSelected ? 'inkInverse' : 'inkMuted'}>
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    gap: Spacing.xs,
    padding: Spacing.xs,
    backgroundColor: Colors.surfaceRaised,
    borderWidth: BorderWidth.thick,
    borderColor: Colors.ink,
    borderRadius: Radius.pill,
    ...hardShadow(3),
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    borderRadius: Radius.pill,
  },
  tabSelected: {
    backgroundColor: Colors.ink,
  },
});
