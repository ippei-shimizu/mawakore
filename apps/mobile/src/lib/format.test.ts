import { formatOwnedOfTotal, formatYen } from './format';

describe('formatYen', () => {
  it('3桁ごとに区切る', () => {
    expect(formatYen(2900)).toBe('¥2,900');
    expect(formatYen(1234567)).toBe('¥1,234,567');
  });

  it('4桁未満は区切らない', () => {
    expect(formatYen(300)).toBe('¥300');
    expect(formatYen(0)).toBe('¥0');
  });

  it('小数は四捨五入する', () => {
    expect(formatYen(241.6)).toBe('¥242');
  });
});

describe('formatOwnedOfTotal', () => {
  it('全種類数があれば単位付きで併記する', () => {
    expect(formatOwnedOfTotal(5, 8)).toBe('5個 / 全8種');
  });

  it('全種類数が未入力なら持っている数だけを出す（PRD §4: 任意入力）', () => {
    expect(formatOwnedOfTotal(3, null)).toBe('3個');
  });

  it('ダブりで全種類数を超えても壊れた分数に見えない（PRD §2.3: ダブりは別アイテム）', () => {
    // 「7 / 6」だと分母超えの進捗に見えるが、「7個 / 全6種」なら事実として読める。
    expect(formatOwnedOfTotal(7, 6)).toBe('7個 / 全6種');
  });
});
