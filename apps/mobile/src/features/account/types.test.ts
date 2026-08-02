import { mockShelves, mockUnsortedItems } from '@/features/shelf/mock-data';
import type { CollectionItem, Shelf } from '@/features/shelf/types';

import { collectionStats, formatYen } from './types';

describe('collectionStats', () => {
  it('未分類も含めて積み上げの総数を数える（PRD §2.4）', () => {
    const stats = collectionStats(mockShelves, mockUnsortedItems);

    const inShelves = mockShelves.reduce(
      (total, shelf) => total + shelf.series.reduce((sum, series) => sum + series.items.length, 0),
      0,
    );

    expect(stats.itemCount).toBe(inShelves + mockUnsortedItems.length);
  });

  it('累計投資額はシリーズごとの「アイテム数×単価」の合計（PRD §2.3）', () => {
    const shelves: Shelf[] = [
      {
        id: 'shelf-a',
        name: 'テスト棚',
        isPublic: true,
        accent: 'coral',
        series: [
          {
            id: 'series-a',
            shelfId: 'shelf-a',
            name: 'テストシリーズ',
            totalCount: 4,
            unitPrice: 400,
            isCompleted: false,
            accent: 'coral',
            items: buildItems('series-a', 3),
          },
        ],
      },
    ];

    expect(collectionStats(shelves, []).totalInvestment).toBe(1200);
  });

  it('未分類アイテムは単価を持ちえないので投資額に入らない（PRD §2.3: 価格はシリーズ単位）', () => {
    expect(collectionStats([], buildItems('unsorted', 5)).totalInvestment).toBe(0);
  });

  it('公開設定の棚だけを公開棚として数える（PRD §6.1）', () => {
    const stats = collectionStats(mockShelves, mockUnsortedItems);

    expect(stats.publicShelfCount).toBe(mockShelves.filter((shelf) => shelf.isPublic).length);
    expect(stats.shelfCount).toBe(mockShelves.length);
  });

  it('コンプ済みのシリーズ数を数える（PRD §4: 自己申告）', () => {
    const stats = collectionStats(mockShelves, mockUnsortedItems);

    expect(stats.completedSeriesCount).toBe(
      mockShelves.flatMap((shelf) => shelf.series).filter((series) => series.isCompleted).length,
    );
  });

  it('棚もアイテムも無ければすべて0を返す（初回起動時に壊れないこと）', () => {
    expect(collectionStats([], [])).toEqual({
      itemCount: 0,
      shelfCount: 0,
      publicShelfCount: 0,
      totalInvestment: 0,
      completedSeriesCount: 0,
    });
  });
});

describe('formatYen', () => {
  it('3桁ごとに区切る', () => {
    expect(formatYen(0)).toBe('¥0');
    expect(formatYen(400)).toBe('¥400');
    expect(formatYen(8700)).toBe('¥8,700');
    expect(formatYen(1234567)).toBe('¥1,234,567');
  });
});

function buildItems(seriesId: string, count: number): CollectionItem[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `${seriesId}-${index}`,
    seriesId,
    acquiredAt: '2026-07-01T12:00:00+09:00',
    color: 'coral' as const,
  }));
}
