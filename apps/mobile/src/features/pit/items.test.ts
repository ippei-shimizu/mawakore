import { mockShelves, mockUnsortedItems } from '@/features/shelf/mock-data';
import type { CollectionItem, Shelf } from '@/features/shelf/types';

import { collectPitItems } from './items';

function item(id: string, acquiredAt: string): CollectionItem {
  return { id, seriesId: 'series-test', acquiredAt, color: 'coral' };
}

const shelves: readonly Shelf[] = [
  {
    id: 'shelf-test',
    name: 'テスト棚',
    isPublic: false,
    accent: 'coral',
    series: [
      {
        id: 'series-test',
        shelfId: 'shelf-test',
        name: 'テストシリーズ',
        totalCount: 3,
        unitPrice: 300,
        isCompleted: false,
        accent: 'coral',
        items: [item('b', '2026-07-05T12:00:00+09:00')],
      },
    ],
  },
];

describe('collectPitItems', () => {
  it('未分類も含めた全アイテムを1つの山にする（PRD §1, §2.4）', () => {
    const items = collectPitItems(shelves, [item('a', '2026-07-01T12:00:00+09:00')]);

    expect(items.map((entry) => entry.id)).toEqual(['a', 'b']);
  });

  it('入手日の古い順に並べる（先頭が山の底になる）', () => {
    const items = collectPitItems(shelves, [
      item('c', '2026-07-09T12:00:00+09:00'),
      item('a', '2026-07-01T12:00:00+09:00'),
    ]);

    expect(items.map((entry) => entry.id)).toEqual(['a', 'b', 'c']);
  });

  it('入手日が同じでも並びが揺れない', () => {
    const sameDay = [item('z', '2026-07-01T12:00:00+09:00'), item('y', '2026-07-01T12:00:00+09:00')];

    expect(collectPitItems([], sameDay).map((entry) => entry.id)).toEqual(['y', 'z']);
  });

  it('モックの棚と未分類のアイテムを取りこぼさない', () => {
    const expected =
      mockShelves.reduce(
        (total, shelf) => total + shelf.series.reduce((count, series) => count + series.items.length, 0),
        0,
      ) + mockUnsortedItems.length;

    expect(collectPitItems(mockShelves, mockUnsortedItems)).toHaveLength(expected);
  });
});
