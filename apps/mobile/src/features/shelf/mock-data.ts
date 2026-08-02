import type { AccentColor } from '@/constants/theme';

import type { CollectionItem, Series, Shelf } from './types';

/**
 * Supabase未構築のあいだ、画面を動かすためのモックデータ（`docs/mawakore-design-doc.md` §5 のRPC接続前）。
 *
 * ここが棚・シリーズ・アイテムの唯一のモック供給元で、他featureもこれを読む。
 * シリーズ名はすべて架空のもの。実在のカプセルトイ商品名は使わない。
 *
 * アイテムは名前を持たない（PRD §2.3）ため、切り抜き写真が入るまでの見分けは色だけ。
 * 同じ色が複数あるのはダブりの表現で、それで正しい。
 */

function buildItems(seriesId: string, colors: readonly AccentColor[], firstDay: number): CollectionItem[] {
  return colors.map((color, index) => ({
    id: `${seriesId}-${index + 1}`,
    seriesId,
    // 入手日は撮影日時の自動記録（PRD §2.3）。モックでは1日ずつずらしておく。
    acquiredAt: `2026-07-${String(firstDay + index).padStart(2, '0')}T12:00:00+09:00`,
    color,
  }));
}

const mochiZoo: Series = {
  id: 'series-mochi-zoo',
  shelfId: 'shelf-desk',
  name: 'もちもち動物園',
  totalCount: 8,
  unitPrice: 400,
  isCompleted: false,
  accent: 'coral',
  // 8種のうち5種ぶんを所持。うち coral と blue はダブりがあるので同じ色が2枚ある。
  items: buildItems('series-mochi-zoo', ['yellow', 'coral', 'coral', 'blue', 'blue', 'green', 'violet'], 1),
};

const sleepyCats: Series = {
  id: 'series-sleepy-cats',
  shelfId: 'shelf-desk',
  name: 'ねむねむ猫ずかん',
  totalCount: 6,
  unitPrice: 300,
  isCompleted: true,
  accent: 'violet',
  items: buildItems('series-sleepy-cats', ['yellow', 'violet', 'violet', 'coral', 'blue', 'green', 'pink'], 8),
};

const deepSea: Series = {
  id: 'series-deep-sea',
  shelfId: 'shelf-desk',
  name: '深海生物コレクション',
  // 全種類数が分からないシリーズ（PRD §4「任意入力。分かる人だけ」）。進捗バーは出ない。
  totalCount: null,
  unitPrice: 500,
  isCompleted: false,
  accent: 'blue',
  items: buildItems('series-deep-sea', ['pink', 'violet', 'yellow'], 15),
};

const miniCafe: Series = {
  id: 'series-mini-cafe',
  shelfId: 'shelf-showcase',
  name: 'ミニチュア喫茶店セット',
  totalCount: 5,
  unitPrice: 500,
  isCompleted: false,
  accent: 'green',
  items: buildItems('series-mini-cafe', ['green', 'coral', 'yellow'], 18),
};

const mushroomFairies: Series = {
  id: 'series-mushroom-fairies',
  shelfId: 'shelf-showcase',
  name: 'きのこの妖精たち',
  totalCount: 6,
  unitPrice: 400,
  isCompleted: false,
  accent: 'pink',
  items: buildItems('series-mushroom-fairies', ['coral', 'yellow'], 22),
};

export const mockShelves: readonly Shelf[] = [
  {
    id: 'shelf-desk',
    name: 'デスクの棚',
    isPublic: true,
    accent: 'coral',
    series: [mochiZoo, sleepyCats, deepSea],
  },
  {
    id: 'shelf-showcase',
    name: 'ちいさいものだけ',
    isPublic: false,
    accent: 'green',
    series: [miniCafe, mushroomFairies],
  },
];

export const mockSeries: readonly Series[] = mockShelves.flatMap((shelf) => shelf.series);

export function findMockSeries(seriesId: string): Series | undefined {
  return mockSeries.find((series) => series.id === seriesId);
}

/** まだどの棚にも分類していないアイテム。積み上げに普通に表示される（PRD §2.4）。 */
export const mockUnsortedItems: readonly CollectionItem[] = buildItems(
  'unsorted',
  ['yellow', 'blue', 'green', 'green', 'coral', 'violet', 'pink'],
  25,
);

/** 無料プランで作れる棚の数（PRD §5, §11.2）。 */
export const FREE_SHELF_LIMIT = 2;
