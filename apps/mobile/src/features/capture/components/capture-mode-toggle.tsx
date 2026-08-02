import { Pressable, StyleSheet, View } from 'react-native';

import { Icon, Text, type IconName } from '@/components/ui';
import { BorderWidth, Colors, Radius, Spacing, hardShadow } from '@/constants/theme';

import type { CaptureMode } from '../types';

export type CaptureModeToggleProps = {
  mode: CaptureMode;
  onChange: (mode: CaptureMode) => void;
};

/**
 * 撮り方の切り替え（PRD §2.2「一括登録」）。
 *
 * 連写は採用済みの一括登録手段で、カプセルトイは一度に大量に増えるため
 * 「1枚ずつ」と同格に置く。撮る前に選べる位置に出すのは、連写に入るために
 * 別画面へ行かせないため（棚を開いたまま撮り続けられるのが連写の要件）。
 */
export function CaptureModeToggle({ mode, onChange }: CaptureModeToggleProps) {
  return (
    <View accessibilityRole="tablist" style={styles.root}>
      <ModeOption
        mode="single"
        current={mode}
        label="1枚ずつ"
        icon="camera.fill"
        hint="撮るたびに切り抜き結果を確認します"
        onChange={onChange}
      />
      <ModeOption
        mode="burst"
        current={mode}
        label="連写"
        icon="square.stack.3d.up.fill"
        hint="確認をはさまず撮り続けます"
        onChange={onChange}
      />
    </View>
  );
}

type ModeOptionProps = {
  mode: CaptureMode;
  current: CaptureMode;
  label: string;
  icon: IconName;
  hint: string;
  onChange: (mode: CaptureMode) => void;
};

function ModeOption({ mode, current, label, icon, hint, onChange }: ModeOptionProps) {
  const isSelected = mode === current;

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: isSelected }}
      accessibilityHint={hint}
      onPress={() => onChange(mode)}
      style={[styles.option, isSelected ? styles.optionSelected : null]}
    >
      <Icon name={icon} size={14} color={isSelected ? 'inkInverse' : 'inkMuted'} />
      <Text variant="label" color={isSelected ? 'inkInverse' : 'inkMuted'}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignSelf: 'center',
    gap: Spacing.xs,
    padding: Spacing.xs,
    backgroundColor: Colors.surfaceRaised,
    borderWidth: BorderWidth.thick,
    borderColor: Colors.ink,
    borderRadius: Radius.pill,
    ...hardShadow(3),
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radius.pill,
  },
  optionSelected: {
    backgroundColor: Colors.ink,
  },
});
