import { mockShelves } from './mock-data';
import { completionRatio, ownedCount, seriesInvestment, shelfItemCount, type Series } from './types';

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
      { id: 'a', seriesId: 'series-test', name: 'A', color: 'coral', owned: true, duplicates: 0 },
      { id: 'b', seriesId: 'series-test', name: 'B', color: 'blue', owned: true, duplicates: 2 },
      { id: 'c', seriesId: 'series-test', name: 'C', color: 'green', owned: false, duplicates: 0 },
    ],
    ...overrides,
  };
}

describe('ownedCount', () => {
  it('所持済みのアイテムだけを数える', () => {
    expect(ownedCount(buildSeries())).toBe(2);
  });
});

describe('completionRatio', () => {
  it('全種類数が分かっていればそれを分母にする', () => {
    expect(completionRatio(buildSeries())).toBe(0.5);
  });

  it('全種類数が未入力なら登録済みアイテム数を分母にする（PRD §4: 全種類数は任意入力）', () => {
    expect(completionRatio(buildSeries({ totalCount: null }))).toBeCloseTo(2 / 3);
  });

  it('分母が0でも NaN にならない', () => {
    expect(completionRatio(buildSeries({ totalCount: null, items: [] }))).toBe(0);
  });

  it('自己申告の全種類数が実際の所持数より少なくても1を超えない', () => {
    expect(completionRatio(buildSeries({ totalCount: 1 }))).toBe(1);
  });
});

describe('seriesInvestment', () => {
  it('ダブりも1回分として単価を掛ける', () => {
    // 所持2種 + ダブり2個 = 4回引いている。
    expect(seriesInvestment(buildSeries())).toBe(4 * 300);
  });

  it('未所持アイテムは投資額に含めない', () => {
    const series = buildSeries({
      items: [{ id: 'c', seriesId: 'series-test', name: 'C', color: 'green', owned: false, duplicates: 0 }],
    });
    expect(seriesInvestment(series)).toBe(0);
  });
});

describe('モックデータ', () => {
  it('無料プランの上限どおり棚は2つ以内（PRD §5）', () => {
    expect(mockShelves.length).toBeLessThanOrEqual(2);
  });

  it('棚のアイテム数は所持済みの合計と一致する', () => {
    const shelf = mockShelves[0];
    const expected = shelf.series.reduce((total, series) => total + ownedCount(series), 0);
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
});
