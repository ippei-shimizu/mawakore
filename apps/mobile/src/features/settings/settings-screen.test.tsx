import { fireEvent, render } from '@testing-library/react-native';
import { router } from 'expo-router';

import { SettingsRows, SettingsScreen } from './settings-screen';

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

describe('SettingsScreen', () => {
  it('着せ替えからテーマ一覧へ進める（PRD §12）', async () => {
    const { getByText } = await render(<SettingsScreen />);

    await fireEvent.press(getByText('着せ替え'));

    expect(router.push).toHaveBeenCalledWith('/settings/themes');
  });

  it('プラン案内への導線を持つ（PRD §11）', async () => {
    const { getByText } = await render(<SettingsScreen />);

    await fireEvent.press(getByText('プラン'));

    expect(router.push).toHaveBeenCalledWith('/billing');
  });

  it('行き先の無い項目は押しても何も起きない', async () => {
    const { getByText } = await render(<SettingsScreen />);

    await fireEvent.press(getByText('登録・ログイン'));
    await fireEvent.press(getByText('ブロックした人'));

    expect(router.push).not.toHaveBeenCalled();
  });

  it('未実装の項目は準備中と分かるようにする', async () => {
    const { getAllByText } = await render(<SettingsScreen />);

    expect(getAllByText('準備中').length).toBeGreaterThan(0);
  });
});

describe('設定メニューの項目', () => {
  /** 仮想化された一覧では画面外の行が描画されないため、項目の網羅は定義側で確かめる。 */
  const labels = SettingsRows.filter((row) => row.kind === 'item').map((row) => row.label);

  it('PRDが設定に置くと定めた項目が揃っている（§12, §11, §6.1, §6.7）', () => {
    expect(labels).toEqual([
      '着せ替え',
      'プラン',
      '登録・ログイン',
      '鍵アカウント',
      'ブロックした人',
      '通報について',
      '利用規約',
      'プライバシーポリシー',
    ]);
  });

  it('画面がある項目だけが行き先を持つ', () => {
    const ready = SettingsRows.filter((row) => row.kind === 'item' && row.onPress !== undefined).map(
      (row) => row.label,
    );

    expect(ready).toEqual(['着せ替え', 'プラン']);
  });
});
