import { fireEvent, render } from '@testing-library/react-native';

import type { CollectionStats } from '../types';
import { ProfileSummary } from './profile-summary';

const stats: CollectionStats = {
  itemCount: 29,
  shelfCount: 2,
  publicShelfCount: 1,
  totalInvestment: 8700,
  completedSeriesCount: 1,
};

const zero: CollectionStats = {
  itemCount: 0,
  shelfCount: 0,
  publicShelfCount: 0,
  totalInvestment: 0,
  completedSeriesCount: 0,
};

function renderSummary(props: Partial<React.ComponentProps<typeof ProfileSummary>> = {}) {
  return render(
    <ProfileSummary
      stats={stats}
      isPaidPlan={false}
      onOpenSettings={jest.fn()}
      onOpenPlans={jest.fn()}
      {...props}
    />,
  );
}

describe('ProfileSummary', () => {
  it('簡易統計として累計投資額とコンプ数を出す（PRD §11）', async () => {
    const { getByText } = await renderSummary();

    expect(getByText('累計投資額')).toBeTruthy();
    expect(getByText('¥8,700')).toBeTruthy();
    expect(getByText('コンプしたシリーズ')).toBeTruthy();
    expect(getByText('1 / 2')).toBeTruthy();
  });

  it('無料プランでは詳細統計をプランへの導線として見せる（PRD §11.2）', async () => {
    const onOpenPlans = jest.fn();
    const { getByText } = await renderSummary({ onOpenPlans });

    await fireEvent.press(getByText('プランを見る'));

    expect(onOpenPlans).toHaveBeenCalledTimes(1);
  });

  it('有料プランでは詳細統計の勧誘を出さない', async () => {
    const { queryByText } = await renderSummary({ isPaidPlan: true });

    expect(queryByText('くわしい統計を見る')).toBeNull();
  });

  it('設定への導線がある', async () => {
    const onOpenSettings = jest.fn();
    const { getByLabelText } = await renderSummary({ onOpenSettings });

    await fireEvent.press(getByLabelText('設定・着せ替えを開く'));

    expect(onOpenSettings).toHaveBeenCalledTimes(1);
  });

  it('統計がすべて0でも数字を描ける（0が条件描画で消えたり漏れたりしないこと）', async () => {
    const { getByText } = await renderSummary({ stats: zero });

    expect(getByText('¥0')).toBeTruthy();
    expect(getByText('0 / 0')).toBeTruthy();
  });
});
