import { StyleSheet, View } from 'react-native';

import { Spacing } from '@/constants/theme';

import { Text } from './text';

export type EmptyStateProps = {
  title: string;
  description?: string;
  /** 行動を促すボタン等。 */
  action?: React.ReactNode;
};

/** 空っぽの一覧に出す案内。 */
export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <View style={styles.root}>
      <Text variant="heading" align="center">
        {title}
      </Text>
      {description ? (
        <Text variant="body" color="inkMuted" align="center">
          {description}
        </Text>
      ) : null}
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.xxxl,
    paddingHorizontal: Spacing.xl,
  },
});
