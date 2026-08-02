import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui';
import { BorderWidth, Colors, Radius, Spacing, hardShadow } from '@/constants/theme';

import { TIMELINE_TABS, timelineTabLabel, type TimelineTab } from '../types';

export type TimelineTabsProps = {
  value: TimelineTab;
  onChange: (tab: TimelineTab) => void;
};

/**
 * タイムラインの3タブ（PRD §6.2）。
 *
 * タブバー（`NativeTabs`）の下にもう1段ネイティブのタブを重ねると階層が分かりにくくなるため、
 * 画面内のピルとして持つ。3つとも同じ幅にして、どれも同格の入り口であることを見せる——
 * 「新着」と「さがす」はフォロワーゼロのユーザーが発見される唯一の経路なので、
 * 「フォロー中」の付属物のように見せない。
 */
export function TimelineTabs({ value, onChange }: TimelineTabsProps) {
  return (
    <View accessibilityRole="tablist" style={styles.root}>
      {TIMELINE_TABS.map((tab) => {
        const isSelected = tab === value;
        const label = timelineTabLabel(tab);

        return (
          <Pressable
            key={tab}
            accessibilityRole="tab"
            accessibilityState={{ selected: isSelected }}
            accessibilityLabel={label}
            onPress={() => onChange(tab)}
            style={[styles.tab, isSelected ? styles.tabSelected : null]}
          >
            {/* 選択中は地が `ink`（ほぼ黒）になるので文字色を反転させる。 */}
            <Text variant="label" align="center" color={isSelected ? 'inkInverse' : 'inkMuted'}>
              {label}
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
    marginHorizontal: Spacing.lg,
    backgroundColor: Colors.surfaceRaised,
    borderWidth: BorderWidth.thick,
    borderColor: Colors.ink,
    borderRadius: Radius.pill,
    ...hardShadow(3),
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    borderRadius: Radius.pill,
  },
  tabSelected: {
    backgroundColor: Colors.ink,
  },
});
