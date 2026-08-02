import { StyleSheet, View } from 'react-native';

import { Badge, BadgeText, Icon, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';

import { shelfItemCount, type Shelf } from '../types';

export type ShelfSectionHeaderProps = {
  shelf: Shelf;
};

/** 棚1つぶんの見出し。公開/非公開は棚ごとに持つ（PRD §5）。 */
export function ShelfSectionHeader({ shelf }: ShelfSectionHeaderProps) {
  return (
    <View style={styles.root}>
      <Badge color={shelf.accent}>
        <BadgeText>{shelf.name}</BadgeText>
      </Badge>
      <Badge color="surfaceRaised">
        <Icon name={shelf.isPublic ? 'globe' : 'lock.fill'} size={12} color="inkMuted" />
        <BadgeText color="inkMuted">{shelf.isPublic ? '公開' : '非公開'}</BadgeText>
      </Badge>
      <Text variant="caption" color="inkSubtle">
        {`${shelfItemCount(shelf)}個`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingTop: Spacing.md,
  },
});
