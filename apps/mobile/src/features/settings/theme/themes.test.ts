import { CURRENT_PLAN } from '@/features/billing/plan-state';

import { DefaultThemeId, Themes, isThemeUnlocked, lockedThemeCount } from './themes';

describe('着せ替えテーマのカタログ（PRD §12.3）', () => {
  it('無料で使えるのは標準テーマだけ', () => {
    const free = Themes.filter((theme) => isThemeUnlocked(theme, 'free'));

    expect(free.map((theme) => theme.id)).toEqual(['standard']);
  });

  it('有料プランでは全テーマが解放される', () => {
    expect(Themes.every((theme) => isThemeUnlocked(theme, 'paid'))).toBe(true);
    expect(lockedThemeCount('paid')).toBe(0);
  });

  it('ロックされたテーマも一覧から消さない（存在自体は見せる）', () => {
    expect(lockedThemeCount('free')).toBe(Themes.length - 1);
    expect(lockedThemeCount('free')).toBeGreaterThan(0);
  });

  it('初期選択は無料プランでも選べるテーマ', () => {
    const initial = Themes.find((theme) => theme.id === DefaultThemeId);

    expect(initial).toBeDefined();
    expect(isThemeUnlocked(initial!, 'free')).toBe(true);
  });

  it('現在のプランは課金未接続のため無料固定', () => {
    expect(CURRENT_PLAN).toBe('free');
  });
});
