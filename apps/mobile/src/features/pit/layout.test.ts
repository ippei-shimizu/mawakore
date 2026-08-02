import type { CollectionItem } from '@/features/shelf/types';

import { computePitLayout } from './layout';

const OPTIONS = { width: 320, height: 400, itemSize: 44 };

function buildItems(count: number): CollectionItem[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `item-${index + 1}`,
    seriesId: 'series-test',
    acquiredAt: `2026-07-${String(index + 1).padStart(2, '0')}T12:00:00+09:00`,
    color: 'coral' as const,
  }));
}

describe('computePitLayout', () => {
  it('同じ入力なら常に同じ座標を返す（Math.random()を使わない）', () => {
    const items = buildItems(20);

    expect(computePitLayout(items, OPTIONS)).toEqual(computePitLayout(items, OPTIONS));
  });

  it('アイテムidが同じなら傾きも同じになる', () => {
    const [placement] = computePitLayout(buildItems(1), OPTIONS);
    const [again] = computePitLayout([{ ...buildItems(1)[0] }], OPTIONS);

    expect(placement.rotation).toBe(again.rotation);
  });

  it('idが違えば置かれ方も違う（整列して見えないようにするため）', () => {
    const [first, second] = computePitLayout(buildItems(2), OPTIONS);

    expect(first.rotation).not.toBe(second.rotation);
  });

  it('すべてのアイテムが箱の内側に収まる', () => {
    for (const placement of computePitLayout(buildItems(60), OPTIONS)) {
      expect(placement.x).toBeGreaterThanOrEqual(0);
      expect(placement.y).toBeGreaterThanOrEqual(0);
      expect(placement.x).toBeLessThanOrEqual(OPTIONS.width - OPTIONS.itemSize);
      expect(placement.y).toBeLessThanOrEqual(OPTIONS.height - OPTIONS.itemSize);
    }
  });

  it('先に入れたアイテムほど下に積まれる', () => {
    const placements = computePitLayout(buildItems(30), OPTIONS);
    const bottom = placements[0];
    const top = placements[placements.length - 1];

    expect(bottom.y).toBeGreaterThan(top.y);
  });

  it('箱に収まる数を超えたぶんは新しいものを残す', () => {
    const items = buildItems(500);
    const placements = computePitLayout(items, OPTIONS);

    expect(placements.length).toBeLessThan(items.length);
    // 山の上に積まれるはずの最新アイテムが消えないこと。
    expect(placements[placements.length - 1].id).toBe('item-500');
  });

  it('箱の大きさを計測できていないうちは何も置かない', () => {
    expect(computePitLayout(buildItems(5), { ...OPTIONS, width: 0, height: 0 })).toEqual([]);
  });

  it('アイテムが無ければ空の配列を返す', () => {
    expect(computePitLayout([], OPTIONS)).toEqual([]);
  });

  it('色はアイテムのものをそのまま引き継ぐ', () => {
    const items = buildItems(2);
    const placements = computePitLayout([{ ...items[0], color: 'blue' }, items[1]], OPTIONS);

    expect(placements[0].color).toBe('blue');
  });
});
