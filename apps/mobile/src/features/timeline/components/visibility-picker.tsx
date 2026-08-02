import { Pressable, StyleSheet, View } from 'react-native';

import { Icon, Text } from '@/components/ui';
import { BorderWidth, Colors, Radius, Spacing } from '@/constants/theme';

import { POST_VISIBILITIES, visibilityIcon, visibilityLabel, type PostVisibility } from '../types';

export type VisibilityPickerProps = {
  value: PostVisibility;
  onChange: (visibility: PostVisibility) => void;
};

/**
 * 投稿の公開範囲（PRD §6.3「既定値を継承。変えたい時だけ触る」）。
 *
 * 既定値が入った状態で出すので、触らずに投稿できる。3つとも並べて見せるのは、
 * いまどこまで見えているのかが**選ばなくても分かる**ようにするため
 * （PRD §6.1「公開範囲の優先ルール ★事故防止のため厳守」）。
 *
 * なお、鍵アカウントなら「だれでも」を選んでも実際に見えるのは承認したフォロワーだけ。
 * その判定はSupabaseのRPC側に置くので、ここでは選択値の見た目だけを扱う。
 */
export function VisibilityPicker({ value, onChange }: VisibilityPickerProps) {
  return (
    <View accessibilityRole="radiogroup" style={styles.root}>
      {POST_VISIBILITIES.map((visibility) => {
        const isSelected = visibility === value;
        const label = visibilityLabel(visibility);

        return (
          <Pressable
            key={visibility}
            accessibilityRole="radio"
            accessibilityState={{ selected: isSelected, checked: isSelected }}
            accessibilityLabel={label}
            onPress={() => onChange(visibility)}
            style={[styles.option, isSelected ? styles.optionSelected : null]}
          >
            {/* 選択中は地が `ink` になるのでアイコンと文字を反転させる。 */}
            <Icon name={visibilityIcon(visibility)} size={13} color={isSelected ? 'inkInverse' : 'inkMuted'} />
            <Text variant="label" color={isSelected ? 'inkInverse' : 'inkMuted'}>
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
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    backgroundColor: Colors.surfaceRaised,
    borderWidth: BorderWidth.base,
    borderColor: Colors.ink,
    borderRadius: Radius.pill,
  },
  optionSelected: {
    backgroundColor: Colors.ink,
  },
});
