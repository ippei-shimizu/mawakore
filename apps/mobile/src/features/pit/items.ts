import type { CollectionItem, Shelf } from '@/features/shelf/types';

/**
 * 積み上げに並べるアイテムを集める。
 *
 * 積み上げは「全アイテム（未分類含む）」の層（PRD §1 の表）。棚に分類済みのものと
 * まだどこにも入れていないものを区別せず1つの山にする。未分類バッジ等で分類を急かさない
 * （PRD §2.4「アプリ内で死蔵を再現しないため」）ので、ここでも出自の情報は落とす。
 */
export function collectPitItems(
  shelves: readonly Shelf[],
  unsortedItems: readonly CollectionItem[],
): CollectionItem[] {
  const items = [...shelves.flatMap((shelf) => shelf.series.flatMap((series) => series.items)), ...unsortedItems];

  // 古いものから順に積もらせるための並べ替え。配列の先頭が山の底になる（`computePitLayout`）。
  // 入手日は撮影日時の自動記録（PRD §2.3）なので、これがそのまま「増えていった順」になる。
  return items.sort((a, b) => compareAcquiredAt(a, b));
}

/** 入手日の昇順。同時刻はidで決めて、並びが実行のたびに揺れないようにする。 */
function compareAcquiredAt(a: CollectionItem, b: CollectionItem): number {
  if (a.acquiredAt === b.acquiredAt) {
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  }
  return a.acquiredAt < b.acquiredAt ? -1 : 1;
}
