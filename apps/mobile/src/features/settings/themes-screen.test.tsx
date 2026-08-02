import { fireEvent, render, within } from '@testing-library/react-native';
import { router } from 'expo-router';

import { Themes } from './theme/themes';
import { ThemesScreen } from './themes-screen';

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

describe('ThemesScreen', () => {
  it('ロック済みテーマも一覧から消さずに並べる（PRD §12.3「存在自体は見せる」）', async () => {
    const { getByText } = await render(<ThemesScreen />);

    for (const theme of Themes) {
      expect(getByText(theme.name)).toBeTruthy();
    }
  });

  it('無料プランではロック済みテーマに鍵の表示を出す（PRD §12.3）', async () => {
    const { getByTestId } = await render(<ThemesScreen />);

    expect(within(getByTestId('theme-row-wood')).getByText('有料')).toBeTruthy();
    expect(within(getByTestId('theme-row-standard')).queryByText('有料')).toBeNull();
  });

  it('初期状態では標準テーマが選択中', async () => {
    const { getByTestId } = await render(<ThemesScreen />);

    expect(within(getByTestId('theme-row-standard')).getByText('選択中')).toBeTruthy();
  });

  it('無料プランではロック済みテーマを選択できない（PRD §12.3 標準テーマのみ・変更不可）', async () => {
    const { getByTestId } = await render(<ThemesScreen />);

    await fireEvent.press(getByTestId('theme-row-showcase'));

    expect(within(getByTestId('theme-row-showcase')).queryByText('選択中')).toBeNull();
    expect(within(getByTestId('theme-row-standard')).getByText('選択中')).toBeTruthy();
  });

  it('ロック済みテーマのタップでプラン案内へ送る（PRD §12.3「タップでプラン案内へ導線をつなぐ」）', async () => {
    const { getByTestId } = await render(<ThemesScreen />);

    await fireEvent.press(getByTestId('theme-row-pastel-mint'));

    expect(router.push).toHaveBeenCalledWith('/billing');
  });

  it('解放済みテーマを押してもプラン案内へは飛ばさない', async () => {
    const { getByTestId } = await render(<ThemesScreen />);

    await fireEvent.press(getByTestId('theme-row-standard'));

    expect(router.push).not.toHaveBeenCalled();
    expect(within(getByTestId('theme-row-standard')).getByText('選択中')).toBeTruthy();
  });

  it('残りのテーマ数とプラン案内を一覧の末尾に出す', async () => {
    const { getByText } = await render(<ThemesScreen />);

    expect(getByText(`あと${Themes.length - 1}つのテーマがあります`)).toBeTruthy();

    await fireEvent.press(getByText('プランを見る'));

    expect(router.push).toHaveBeenCalledWith('/billing');
  });

  it('選んでも見た目が変わらないことを画面に明記する', async () => {
    const { getByText } = await render(<ThemesScreen />);

    expect(
      getByText('いまは選ぶところまで。色を実際に切り替える仕組みはまだ入っていないため、選んでも見た目は変わりません。'),
    ).toBeTruthy();
  });
});
