import { fireEvent, render } from '@testing-library/react-native';
import { router } from 'expo-router';

import { mockShelves, mockUnsortedItems } from '@/features/shelf/mock-data';

import { ProfileScreen } from './profile-screen';
import { formatYen } from '@/lib/format';

import { collectionStats } from './types';

jest.mock('expo-router', () => ({
  router: {
    push: jest.fn(),
    back: jest.fn(),
    replace: jest.fn(),
    canGoBack: jest.fn(() => true),
  },
}));

beforeEach(() => {
  jest.clearAllMocks();
});

const stats = collectionStats(mockShelves, mockUnsortedItems);

describe('ProfileScreen', () => {
  it('積み上げ数・棚数をコレクションから計算して出す', async () => {
    const { getByText } = await render(<ProfileScreen />);

    expect(getByText(`${stats.itemCount}`)).toBeTruthy();
    expect(getByText('積み上げ')).toBeTruthy();
    expect(getByText(`${stats.publicShelfCount} / ${stats.shelfCount}`)).toBeTruthy();
  });

  it('累計投資額を金額として出す（PRD §11 簡易統計）', async () => {
    const { getByText } = await render(<ProfileScreen />);

    expect(getByText(formatYen(stats.totalInvestment))).toBeTruthy();
  });

  it('公開している棚だけをショールームとして並べる（PRD §6.1）', async () => {
    const { getByLabelText, queryByLabelText } = await render(<ProfileScreen />);

    const publicShelf = mockShelves.find((shelf) => shelf.isPublic);
    const privateShelf = mockShelves.find((shelf) => !shelf.isPublic);

    expect(getByLabelText(`${publicShelf?.name}を開く`)).toBeTruthy();
    expect(queryByLabelText(`${privateShelf?.name}を開く`)).toBeNull();
  });

  it('設定への導線から設定画面へ進む', async () => {
    const { getByLabelText } = await render(<ProfileScreen />);

    await fireEvent.press(getByLabelText('設定・着せ替えを開く'));

    expect(router.push).toHaveBeenCalledWith('/settings');
  });

  it('フォロワー数が仮の値であることを画面上で断る（フォロー機能は別issue）', async () => {
    const { getByText } = await render(<ProfileScreen />);

    expect(getByText('フォロー機能は準備中のため、フォロワー数は仮の値です。')).toBeTruthy();
  });
});
