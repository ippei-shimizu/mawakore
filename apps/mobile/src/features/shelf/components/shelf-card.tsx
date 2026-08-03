import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { View } from '@/components/ui/view';
import { Colors, Spacing } from '@/constants/theme';
import type { Shelf } from '@/features/shelf/types';

const woodShelfImage = require('@/assets/images/wood-shelf.png');

export type ShelfCardProps = {
  shelf: Shelf;
  onPress?: () => void;
};

// マイ棚一覧の1枚のカード。shelf-list-screenでのみ使うためfeatures/shelf/components/に留める
// （コロケーションの原則。複数featureから使うようになったらcomponents/ui/へ昇格する）。
export function ShelfCard({ shelf, onPress }: ShelfCardProps) {
  return (
    <Pressable onPress={onPress}>
      <Card offset="sm" radius="medium" style={styles.card}>
        <View style={styles.header}>
          <Text weight="extraBold" style={styles.name}>
            {shelf.name}
          </Text>
          <Badge label={shelf.progressLabel} backgroundColor={shelf.badgeColor} />
        </View>
        <View style={styles.shelfArea}>
          <View style={styles.itemRow}>
            {shelf.items.map((item) => (
              <View key={item.id} style={[styles.itemChip, { backgroundColor: item.color }]}>
                <Text style={styles.itemEmoji}>{item.emoji}</Text>
              </View>
            ))}
          </View>
          <Image source={woodShelfImage} style={styles.woodShelf} contentFit="cover" />
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.three,
    gap: Spacing.two,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 13,
  },
  shelfArea: {
    position: 'relative',
  },
  itemRow: {
    flexDirection: 'row',
    gap: Spacing.two,
    marginBottom: -10,
    zIndex: 1,
    paddingLeft: Spacing.one,
  },
  itemChip: {
    width: 32,
    height: 32,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.light.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemEmoji: {
    // カスタムフォント（M PLUS Rounded 1c）は絵文字グリフを持たず、明示的なfontFamily指定は
    // iOSのフォントフォールバックを無効化してしまう（「?」のトーフ表示になる）。
    // undefinedで明示的に打ち消し、システムのカラー絵文字フォントへフォールバックさせる。
    fontFamily: undefined,
    fontSize: 16,
  },
  woodShelf: {
    width: '100%',
    height: 22,
    borderRadius: 3,
    borderWidth: 2,
    borderColor: Colors.light.ink,
  },
});
