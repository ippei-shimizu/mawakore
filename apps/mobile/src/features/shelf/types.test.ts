import { mockShelves } from './mock-data';
import { completionRatio, missingCount, seriesInvestment, shelfItemCount, type Series } from './types';

function buildSeries(overrides: Partial<Series> = {}): Series {
  return {
    id: 'series-test',
    shelfId: 'shelf-test',
    name: 'テストシリーズ',
    totalCount: 4,
    unitPrice: 300,
    isCompleted: false,
    accent: 'coral',
    items: [
      { id: 'a', seriesId: 'series-test', acquiredAt: '2026-07-01T12:00:00+09:00', color: 'coral' },
      { id: 'b', seriesId: 'series-test', acquiredAt: '2026-07-02T12:00:00+09:00', color: 'blue' },
    ],
    ...overrides,
  };
}

describe('completionRatio', () => {
  it('全種類数を分母にする', () => {
    expect(completionRatio(buildSeries())).toBe(0.5);
  });

  it('全種類数が未入力なら進捗を出せないのでnullを返す（PRD §4: 全種類数は任意入力）', () => {
    expect(completionRatio(buildSeries({ totalCount: null }))).toBeNull();
  });

  it('全種類数が0でもゼロ割りせずnullを返す', () => {
    expect(completionRatio(buildSeries({ totalCount: 0 }))).toBeNull();
  });

  it('自己申告の全種類数より多く持っていても1を超えない', () => {
    expect(completionRatio(buildSeries({ totalCount: 1 }))).toBe(1);
  });
});

describe('missingCount', () => {
  it('全種類数から持っている数を引いた個数を返す', () => {
    expect(missingCount(buildSeries())).toBe(2);
  });

  it('全種類数が未入力なら未所持の枠は出せない（公式データを持たないため。PRD §4）', () => {
    expect(missingCount(buildSeries({ totalCount: null }))).toBe(0);
  });

  it('ダブりで全種類数を超えていても負にならない', () => {
    expect(missingCount(buildSeries({ totalCount: 1 }))).toBe(0);
  });
});

describe('seriesInvestment', () => {
  it('アイテム数×単価で計算する（PRD §2.3）', () => {
    expect(seriesInvestment(buildSeries())).toBe(2 * 300);
  });

  it('ダブりは別アイテムとして数えるので投資額にも乗る', () => {
    const series = buildSeries({
      items: [
        ...buildSeries().items,
        { id: 'c', seriesId: 'series-test', acquiredAt: '2026-07-03T12:00:00+09:00', color: 'coral' },
      ],
    });
    expect(seriesInvestment(series)).toBe(3 * 300);
  });
});

describe('モックデータ', () => {
  it('無料プランの上限どおり棚は2つ以内（PRD §5）', () => {
    expect(mockShelves.length).toBeLessThanOrEqual(2);
  });

  it('棚のアイテム数は各シリーズの合計と一致する', () => {
    const shelf = mockShelves[0];
    const expected = shelf.series.reduce((total, series) => total + series.items.length, 0);
    expect(shelfItemCount(shelf)).toBe(expected);
  });

  it('アイテムのseriesIdが親シリーズと矛盾しない', () => {
    for (const shelf of mockShelves) {
      for (const series of shelf.series) {
        expect(series.shelfId).toBe(shelf.id);
        for (const item of series.items) {
          expect(item.seriesId).toBe(series.id);
        }
      }
    }
  });

  it('アイテムは名前を持たない（PRD §2.3: 名前・入手場所・メモは持たない）', () => {
    for (const series of mockShelves.flatMap((shelf) => shelf.series)) {
      for (const item of series.items) {
        expect(item).not.toHaveProperty('name');
      }
    }
  });
});
