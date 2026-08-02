import { StyleSheet } from 'react-native';

import { SegmentedTabs, type SegmentedTabItem } from '@/components/ui';
import { Spacing } from '@/constants/theme';

import { TIMELINE_TABS, timelineTabLabel, type TimelineTab } from '../types';

export type TimelineTabsProps = {
  value: TimelineTab;
  onChange: (tab: TimelineTab) => void;
};

const ITEMS: readonly SegmentedTabItem<TimelineTab>[] = TIMELINE_TABS.map((tab) => ({
  value: tab,
  label: timelineTabLabel(tab),
}));

/**
 * タイムラインの3タブ（PRD §6.2）。
 *
 * タブバー（`NativeTabs`）の下にもう1段ネイティブのタブを重ねると階層が分かりにくくなるため、
 * 画面内のピルとして持つ。等幅にするのは `SegmentedTabs` 側の既定の振る舞い——
 * 「新着」と「さがす」はフォロワーゼロのユーザーが発見される唯一の経路なので、
 * 「フォロー中」の付属物のように見せない。
 */
export function TimelineTabs({ value, onChange }: TimelineTabsProps) {
  return (
    <SegmentedTabs
      items={ITEMS}
      value={value}
      onChange={onChange}
      accessibilityLabel="タイムラインの表示"
      style={styles.root}
    />
  );
}

const styles = StyleSheet.create({
  root: {
    marginHorizontal: Spacing.lg,
  },
});
