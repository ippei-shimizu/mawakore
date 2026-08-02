import { createContext, useContext } from 'react';
import { Pressable, StyleSheet, View, type PressableProps, type ViewStyle } from 'react-native';

import {
  AccentColors,
  BorderWidth,
  Colors,
  Radius,
  Spacing,
  hardShadow,
  type AccentColor,
} from '@/constants/theme';

import { Text, type TextProps } from './text';

export type ButtonVariant = AccentColor | 'neutral' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

type ButtonContextValue = { size: ButtonSize; disabled: boolean };

const ButtonContext = createContext<ButtonContextValue>({ size: 'md', disabled: false });

export type ButtonProps = Omit<PressableProps, 'style' | 'children'> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** 横幅いっぱいに広げる。 */
  block?: boolean;
  style?: ViewStyle;
  children: React.ReactNode;
};

/**
 * 押下できる原色ブロック。文字列は `ButtonText`、アイコンは `ButtonIcon` として渡す
 * （react-native-skills: design-system-compound-components）。
 *
 * ```tsx
 * <Button variant="coral" onPress={onPress}>
 *   <ButtonText>はじめる</ButtonText>
 * </Button>
 * ```
 */
export function Button({
  variant = 'coral',
  size = 'md',
  block = false,
  disabled = false,
  style,
  children,
  ...rest
}: ButtonProps) {
  const isGhost = variant === 'ghost';
  // Pressable の `disabled` は `boolean | null | undefined` なので真偽値に均す。
  const isDisabled = disabled === true;

  return (
    <ButtonContext.Provider value={{ size, disabled: isDisabled }}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: isDisabled }}
        disabled={isDisabled}
        style={({ pressed }) => [
          styles.base,
          sizeStyles[size],
          isGhost ? styles.ghost : { backgroundColor: backgroundFor(variant), ...hardShadow(4) },
          block ? styles.block : null,
          isDisabled ? styles.disabled : null,
          // 押下時は影のぶんだけ沈み込ませる。ネオブルータリズム定番の手触り。
          pressed && !isGhost && !isDisabled ? styles.pressed : null,
          style,
        ]}
        {...rest}
      >
        {children}
      </Pressable>
    </ButtonContext.Provider>
  );
}

export type ButtonTextProps = Omit<TextProps, 'variant'>;

export function ButtonText({ color, style, ...rest }: ButtonTextProps) {
  const { size, disabled } = useContext(ButtonContext);

  return (
    <Text
      variant={size === 'sm' ? 'label' : size === 'lg' ? 'title' : 'heading'}
      color={color ?? 'ink'}
      style={[disabled ? styles.disabledLabel : null, style]}
      {...rest}
    />
  );
}

export type ButtonIconProps = { children: React.ReactNode };

/** ボタン内のアイコン枠。`Icon` を子に渡す。 */
export function ButtonIcon({ children }: ButtonIconProps) {
  return <View style={styles.icon}>{children}</View>;
}

function backgroundFor(variant: Exclude<ButtonVariant, 'ghost'>) {
  return variant === 'neutral' ? Colors.surfaceRaised : AccentColors[variant];
}

const sizeStyles = StyleSheet.create({
  sm: { paddingVertical: Spacing.xs + 2, paddingHorizontal: Spacing.md, borderRadius: Radius.sm, gap: Spacing.xs },
  md: { paddingVertical: Spacing.md, paddingHorizontal: Spacing.xl, borderRadius: Radius.md, gap: Spacing.sm },
  lg: { paddingVertical: Spacing.lg, paddingHorizontal: Spacing.xxl, borderRadius: Radius.md, gap: Spacing.sm },
});

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
    borderWidth: BorderWidth.thick,
    borderColor: Colors.ink,
  },
  ghost: {
    borderWidth: 0,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.sm,
  },
  block: {
    alignSelf: 'stretch',
  },
  pressed: {
    transform: [{ translateX: 4 }, { translateY: 4 }],
    shadowOpacity: 0,
    elevation: 0,
  },
  disabled: {
    opacity: 0.45,
  },
  disabledLabel: {
    opacity: 0.9,
  },
  icon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
