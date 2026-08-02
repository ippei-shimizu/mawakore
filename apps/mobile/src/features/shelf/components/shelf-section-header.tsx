import { StyleSheet, View } from 'react-native';

import { Badge, BadgeText, Button, ButtonIcon, ButtonText, Icon, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';

import { shelfItemCount, type Shelf } from '../types';

export type ShelfSectionHeaderProps = {
  shelf: Shelf;
  /** PRD §2.1「棚から撮る」。撮る前に棚が確定しているので、撮影後の入力が要らない。 */
  onCapture: () => void;
};

/** 棚1つぶんの見出し。公開/非公開は棚ごとに持つ（PRD §5）。 */
export function ShelfSectionHeader({ shelf, onCapture }: ShelfSectionHeaderProps) {
  return (
    <View style={styles.root}>
      <Badge color={shelf.accent}>
        <BadgeText>{shelf.name}</BadgeText>
      </Badge>
      <Badge color="surfaceRaised">
        <Icon name={shelf.isPublic ? 'globe' : 'lock.fill'} size={12} color="inkMuted" />
        <BadgeText color="inkMuted">{shelf.isPublic ? '公開' : '非公開'}</BadgeText>
      </Badge>
      <Text variant="caption" color="inkSubtle" style={styles.count}>
        {`${shelfItemCount(shelf)}個`}
      </Text>
      <Button variant="neutral" size="sm" onPress={onCapture} accessibilityLabel={`${shelf.name}に撮る`}>
        <ButtonIcon>
          <Icon name="camera.fill" size={13} />
        </ButtonIcon>
        <ButtonText>撮る</ButtonText>
      </Button>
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
  count: {
    flex: 1,
  },
});
