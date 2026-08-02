import { Pressable, StyleSheet, View } from 'react-native';

import { CapsuleFigure, List, Text } from '@/components/ui';
import { BorderWidth, Colors, Radius, Spacing } from '@/constants/theme';

import { mockQuoteCandidates } from '../mock-data';
import type { PostQuote } from '../types';

export type ShelfQuotePickerProps = {
  onSelect: (quote: PostQuote) => void;
};

/**
 * 棚アイテムの引用を選ぶ（PRD §6.3「棚アイテムの引用｜切り抜き画像を添付できる」／
 * §19.3「投稿作成の画像選択に『棚から選ぶ』を置き、棚→シリーズ→アイテムを辿って添付する」）。
 *
 * 階層を辿らせず、持っているアイテムを1列に並べて即選べるようにしている。
 * アイテムは名前を持たない（PRD §2.3）ので、辿る途中の画面に出せる情報がシリーズ名しかなく、
 * 階層にしてもタップ数が増えるだけになるため。
 *
 * アイテム数はコレクションの成長に比例して増えるので、横一列も `List`（仮想化）で描く。
 */
export function ShelfQuotePicker({ onSelect }: ShelfQuotePickerProps) {
  const candidates = mockQuoteCandidates();

  return (
    <List
      horizontal
      data={candidates}
      keyExtractor={(quote: PostQuote) => `${quote.seriesId}-${quote.itemId}`}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
      ListEmptyComponent={
        <Text variant="body" color="inkMuted">
          まだ飾ったものがありません。
        </Text>
      }
      renderItem={({ item: quote }) => (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${quote.seriesName}のアイテムを引用する`}
          onPress={() => onSelect(quote)}
          style={styles.candidate}
        >
          <CapsuleFigure color={quote.itemColor} size={44} />
          <View style={styles.caption}>
            <Text variant="caption" color="inkMuted" numberOfLines={2}>
              {quote.seriesName}
            </Text>
          </View>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    gap: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  candidate: {
    width: 88,
    alignItems: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.xs,
    backgroundColor: Colors.surfaceRaised,
    borderWidth: BorderWidth.thin,
    borderColor: Colors.ink,
    borderRadius: Radius.md,
  },
  caption: {
    alignItems: 'center',
  },
});
