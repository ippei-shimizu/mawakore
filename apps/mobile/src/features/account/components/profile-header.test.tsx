import { render } from '@testing-library/react-native';

import type { AccountProfile, CollectionStats } from '../types';
import { ProfileHeader } from './profile-header';

const account: AccountProfile = {
  displayName: 'ころ子',
  handle: 'koroko_724',
  accent: 'violet',
  followerCount: 86,
  followingCount: 42,
  isPaidPlan: false,
};

const stats: CollectionStats = {
  itemCount: 29,
  shelfCount: 2,
  publicShelfCount: 1,
  totalInvestment: 8700,
  completedSeriesCount: 1,
};

describe('ProfileHeader', () => {
  it('表示名とハンドル、3つの数を出す', async () => {
    const { getByText } = await render(<ProfileHeader account={account} stats={stats} />);

    expect(getByText('ころ子')).toBeTruthy();
    expect(getByText('@koroko_724')).toBeTruthy();
    expect(getByText('29')).toBeTruthy();
    expect(getByText('2')).toBeTruthy();
    expect(getByText('86')).toBeTruthy();
  });

  it('まだ何も持っていなくても0として描ける（生の数値がそのまま漏れないこと）', async () => {
    const empty: CollectionStats = {
      itemCount: 0,
      shelfCount: 0,
      publicShelfCount: 0,
      totalInvestment: 0,
      completedSeriesCount: 0,
    };

    const { getAllByText, getByText } = await render(
      <ProfileHeader account={{ ...account, followerCount: 0 }} stats={empty} />,
    );

    expect(getAllByText('0')).toHaveLength(3);
    expect(getByText('積み上げ')).toBeTruthy();
  });
});
