import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui';
import { BorderWidth, Colors, Radius, Spacing } from '@/constants/theme';

export type TagPickerProps = {
  tags: readonly string[];
  /** いま付いている（＝絞り込みに使っている）タグ。 */
  selected: readonly string[];
  onToggle: (tag: string) => void;
};

/**
 * タグをタップで付け外しするための候補列。投稿作成のタグ付与と、さがすタブの絞り込みの
 * 両方で使う。
 *
 * PRD §6.3 は「自由入力を主経路にしない。候補を自動生成し、タップで付与」——
 * **キーボードを開かずに投稿を完了できる**ことがゴールなので、候補のタップが主経路になる。
 * 同じ形をさがすタブでも使うのは、付けるタグと探すタグが同じ語彙であることを見せるため。
 */
export function TagPicker({ tags, selected, onToggle }: TagPickerProps) {
  return (
    <View style={styles.root}>
      {tags.map((tag) => {
        const isSelected = selected.includes(tag);

        return (
          <Pressable
            key={tag}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            accessibilityLabel={tag}
            onPress={() => onToggle(tag)}
            style={[styles.chip, isSelected ? styles.chipSelected : null]}
          >
            {/* 選択中は地が `ink` になるので文字色を反転させる。 */}
            <Text variant="label" color={isSelected ? 'inkInverse' : 'inkMuted'}>
              {tag}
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
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  chip: {
    paddingVertical: Spacing.xs + 2,
    paddingHorizontal: Spacing.md,
    backgroundColor: Colors.surfaceRaised,
    borderWidth: BorderWidth.base,
    borderColor: Colors.ink,
    borderRadius: Radius.pill,
  },
  chipSelected: {
    backgroundColor: Colors.ink,
  },
});
