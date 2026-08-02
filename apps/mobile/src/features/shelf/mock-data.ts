import type { AccentColor } from '@/constants/theme';

import type { CollectionItem, Series, Shelf } from './types';

/**
 * Supabase未構築のあいだ、画面を動かすためのモックデータ（`docs/mawakore-design-doc.md` §5 のRPC接続前）。
 *
 * ここが棚・シリーズ・アイテムの唯一のモック供給元で、他featureもこれを読む。
 * シリーズ名・キャラ名はすべて架空のもの。実在のカプセルトイ商品名は使わない。
 */

/** 未所持は名前を伏せる（PRD §3 シルエット表示）ため、UI側で使う伏せ字。 */
export const UNKNOWN_ITEM_NAME = '？？？';

type ItemSeed = { name: string; color: AccentColor; owned: boolean; duplicates?: number };

function buildItems(seriesId: string, seeds: readonly ItemSeed[]): CollectionItem[] {
  return seeds.map((seed, index) => ({
    id: `${seriesId}-${index + 1}`,
    seriesId,
    name: seed.name,
    color: seed.color,
    owned: seed.owned,
    duplicates: seed.duplicates ?? 0,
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
  items: buildItems('series-mochi-zoo', [
    { name: 'もちカピバラ', color: 'yellow', owned: true, duplicates: 2 },
    { name: 'もちアルパカ', color: 'coral', owned: true },
    { name: 'もちペンギン', color: 'blue', owned: true, duplicates: 1 },
    { name: 'もちカワウソ', color: 'green', owned: true },
    { name: 'もちハリネズミ', color: 'lavender', owned: true },
    { name: 'もちナマケモノ', color: 'pink', owned: false },
    { name: 'もちシマウマ', color: 'blue', owned: false },
    { name: 'もちレッサーパンダ', color: 'coral', owned: false },
  ]),
};

const sleepyCats: Series = {
  id: 'series-sleepy-cats',
  shelfId: 'shelf-desk',
  name: 'ねむねむ猫ずかん',
  totalCount: 6,
  unitPrice: 300,
  isCompleted: true,
  accent: 'lavender',
  items: buildItems('series-sleepy-cats', [
    { name: 'まるまり三毛', color: 'yellow', owned: true },
    { name: 'のびのび黒猫', color: 'lavender', owned: true, duplicates: 3 },
    { name: 'ごろごろ茶トラ', color: 'coral', owned: true },
    { name: 'すやすやサバトラ', color: 'blue', owned: true },
    { name: 'ぐったり白猫', color: 'green', owned: true, duplicates: 1 },
    { name: 'ねぼすけハチワレ', color: 'pink', owned: true },
  ]),
};

const deepSea: Series = {
  id: 'series-deep-sea',
  shelfId: 'shelf-desk',
  name: '深海生物コレクション',
  // 全種類数が分からないシリーズ（PRD §4「任意入力。分かる人だけ」）。
  totalCount: null,
  unitPrice: 500,
  isCompleted: false,
  accent: 'blue',
  items: buildItems('series-deep-sea', [
    { name: 'メンダコ', color: 'pink', owned: true },
    { name: 'ダイオウグソクムシ', color: 'lavender', owned: true },
    { name: 'チョウチンアンコウ', color: 'yellow', owned: true, duplicates: 1 },
    { name: 'リュウグウノツカイ', color: 'blue', owned: false },
  ]),
};

const miniCafe: Series = {
  id: 'series-mini-cafe',
  shelfId: 'shelf-showcase',
  name: 'ミニチュア喫茶店セット',
  totalCount: 5,
  unitPrice: 500,
  isCompleted: false,
  accent: 'green',
  items: buildItems('series-mini-cafe', [
    { name: 'クリームソーダ', color: 'green', owned: true },
    { name: 'ナポリタン', color: 'coral', owned: true },
    { name: 'プリンアラモード', color: 'yellow', owned: true, duplicates: 1 },
    { name: 'コーヒーサイフォン', color: 'blue', owned: false },
    { name: 'レジスター', color: 'pink', owned: false },
  ]),
};

const mushroomFairies: Series = {
  id: 'series-mushroom-fairies',
  shelfId: 'shelf-showcase',
  name: 'きのこの妖精たち',
  totalCount: 6,
  unitPrice: 400,
  isCompleted: false,
  accent: 'pink',
  items: buildItems('series-mushroom-fairies', [
    { name: 'ベニテングの妖精', color: 'coral', owned: true },
    { name: 'シイタケの妖精', color: 'yellow', owned: true },
    { name: 'エノキの妖精', color: 'lavender', owned: false },
    { name: 'マイタケの妖精', color: 'green', owned: false },
    { name: 'シメジの妖精', color: 'blue', owned: false },
    { name: 'トリュフの妖精', color: 'pink', owned: false },
  ]),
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

/** まだどの棚にも分類していないアイテム。積み上げ（PRD §1）に置かれる。 */
export const mockUnsortedItems: readonly CollectionItem[] = buildItems('unsorted', [
  { name: 'なぞのカプセル', color: 'yellow', owned: true },
  { name: 'ちいさいロボ', color: 'blue', owned: true },
  { name: 'まめカエル', color: 'green', owned: true, duplicates: 1 },
  { name: 'おすわりクマ', color: 'coral', owned: true },
  { name: 'ほしのかけら', color: 'lavender', owned: true },
]);

/** 無料プランで作れる棚の数（PRD §5, §11.2）。 */
export const FREE_SHELF_LIMIT = 2;
