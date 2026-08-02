import { router } from 'expo-router';
import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Button,
  ButtonIcon,
  ButtonText,
  Card,
  Icon,
  List,
  Screen,
  ScreenHeader,
  Text,
} from '@/components/ui';
import { Spacing } from '@/constants/theme';

import { SeriesCard } from './components/series-card';
import { ShelfSectionHeader } from './components/shelf-section-header';
import { FREE_SHELF_LIMIT, mockShelves } from './mock-data';
import type { Series, Shelf } from './types';

/**
 * 棚ビュー（PRD §3-5）。棚ごとにシリーズを整列させ、未所持はシルエットで見せる。
 *
 * データはモック（`mock-data.ts`）。Supabase RPC連携は別issue。
 */
export function ShelfScreen() {
  const rows = useMemo(() => toRows(mockShelves), []);

  return (
    <Screen>
      <ScreenHeader
        title="棚"
        trailing={
          // PRD §2.1「とりあえず撮る」。棚を決めずに撮り、未分類として積み上げに入る経路。
          <Button
            variant="coral"
            size="sm"
            accessibilityLabel="とりあえず撮る"
            onPress={() => router.push('/capture')}
          >
            <ButtonIcon>
              <Icon name="camera.fill" size={14} />
            </ButtonIcon>
          </Button>
        }
      />
      <List
        data={rows}
        keyExtractor={(row) => row.key}
        contentContainerStyle={styles.content}
        ListFooterComponent={<ShelfLimitNotice count={mockShelves.length} />}
        renderItem={({ item: row }) =>
          row.kind === 'shelf' ? (
            <ShelfSectionHeader
              shelf={row.shelf}
              onCapture={() => router.push({ pathname: '/capture', params: { shelfId: row.shelf.id } })}
            />
          ) : (
            <SeriesCard
              series={row.series}
              onPress={() => router.push({ pathname: '/series/[id]', params: { id: row.series.id } })}
            />
          )
        }
      />
    </Screen>
  );
}

type ShelfRow = { kind: 'shelf'; key: string; shelf: Shelf } | { kind: 'series'; key: string; series: Series };

/**
 * 棚とシリーズを1本の配列に均して仮想化できる形にする
 * （react-native-skills: list-performance-virtualize）。
 */
function toRows(shelves: readonly Shelf[]): ShelfRow[] {
  return shelves.flatMap<ShelfRow>((shelf) => [
    { kind: 'shelf', key: `shelf-${shelf.id}`, shelf },
    ...shelf.series.map<ShelfRow>((series) => ({ kind: 'series', key: `series-${series.id}`, series })),
  ]);
}

/** 無料プランの棚上限（PRD §5, §11.2）を、課金導線とセットで見せる。 */
function ShelfLimitNotice({ count }: { count: number }) {
  const remaining = Math.max(0, FREE_SHELF_LIMIT - count);

  return (
    <Card background="surface" depth={3} style={styles.notice}>
      <View style={styles.noticeText}>
        <Text variant="heading">
          {remaining > 0 ? `あと${remaining}つ棚を作れます` : '棚をもっと作りますか？'}
        </Text>
        <Text variant="body" color="inkMuted">
          {`無料プランで作れる棚は${FREE_SHELF_LIMIT}つまで。それ以上のアイテムは積み上げに置かれます。`}
        </Text>
      </View>
      {remaining > 0 ? (
        <Button variant="yellow" size="sm" onPress={() => router.push('/shelf-settings')}>
          <ButtonText>棚をつくる</ButtonText>
        </Button>
      ) : (
        <Button variant="yellow" size="sm" onPress={() => router.push('/billing')}>
          <ButtonText>プランを見る</ButtonText>
        </Button>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.md,
  },
  notice: {
    marginTop: Spacing.lg,
    gap: Spacing.md,
  },
  noticeText: {
    gap: Spacing.xs,
  },
});
