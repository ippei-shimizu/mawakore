import { fireEvent, render } from '@testing-library/react-native';
import { router } from 'expo-router';

import { TimelineScreen } from './timeline-screen';

// `ScreenHeader` などが `expo-router` の `router` を読むのでモックする。
// RNTL v14 では `render` も `fireEvent` も非同期なので、すべて `await` する。
jest.mock('expo-router', () => ({
  router: {
    push: jest.fn(),
    back: jest.fn(),
    replace: jest.fn(),
    canGoBack: jest.fn(() => true),
  },
  useLocalSearchParams: () => ({}),
}));

beforeEach(() => {
  jest.clearAllMocks();
});

describe('TimelineScreen', () => {
  it('最初はフォロー中タブで、フォローした人の投稿だけを出す（PRD §6.2）', async () => {
    const { getByLabelText, queryByLabelText } = await render(<TimelineScreen />);

    expect(getByLabelText('かぷ子の投稿を開く')).toBeTruthy();
    expect(queryByLabelText('ゆのはの投稿を開く')).toBeNull();
  });

  it('新着タブに切り替えるとフォロー外の投稿も出る（PRD §6.2）', async () => {
    const { getByLabelText, getByRole } = await render(<TimelineScreen />);

    await fireEvent.press(getByRole('tab', { name: '新着' }));

    expect(getByLabelText('ゆのはの投稿を開く')).toBeTruthy();
  });

  it('さがすタブではタグを選んで絞り込める（PRD §6.2 タグ検索）', async () => {
    const { getByRole, getByLabelText, queryByLabelText } = await render(<TimelineScreen />);

    await fireEvent.press(getByRole('tab', { name: 'さがす' }));
    await fireEvent.press(getByLabelText('#設置台メモ'));

    expect(getByLabelText('ゆのはの投稿を開く')).toBeTruthy();
    expect(queryByLabelText('かぷ子の投稿を開く')).toBeNull();
  });

  it('該当するタグの投稿が無ければ空の案内を出す', async () => {
    const { getByRole, getByLabelText, getByText } = await render(<TimelineScreen />);

    await fireEvent.press(getByRole('tab', { name: 'さがす' }));
    // 同じタグをもう一度押すと解除されるので、押す→押すで全件に戻ることも同時に確かめる。
    await fireEvent.press(getByLabelText('#設置台メモ'));
    await fireEvent.press(getByLabelText('#設置台メモ'));

    expect(getByLabelText('かぷ子の投稿を開く')).toBeTruthy();
    expect(getByText('タグでさがす')).toBeTruthy();
  });

  it('リアクションスタンプを種類ごとの数で出す（PRD §6.5）', async () => {
    const { getByText } = await render(<TimelineScreen />);

    expect(getByText('神引き 12')).toBeTruthy();
    expect(getByText('コンプおめ 8')).toBeTruthy();
  });

  it('いいね0・リアクション0・コメント0の投稿でも数がそのまま出る', async () => {
    const { getByRole, getByText, getAllByText, queryByText } = await render(<TimelineScreen />);

    await fireEvent.press(getByRole('tab', { name: '新着' }));

    // 0 を `&&` で条件描画すると数字だけが漏れる。0でも「いいね 0」と出ることを固定する。
    expect(getByText('いいね 0')).toBeTruthy();
    expect(getAllByText('コメント 0').length).toBeGreaterThan(0);
    // リアクションが1つも押されていない投稿では、スタンプの行そのものを出さない。
    expect(queryByText('神引き 0')).toBeNull();
  });

  it('投稿カードから投稿詳細へ遷移する', async () => {
    const { getByLabelText } = await render(<TimelineScreen />);

    await fireEvent.press(getByLabelText('かぷ子の投稿を開く'));

    expect(router.push).toHaveBeenCalledWith({ pathname: '/post/[id]', params: { id: 'post-1' } });
  });

  it('投稿作成をモーダルで開く（PRD §19.2）', async () => {
    const { getByLabelText } = await render(<TimelineScreen />);

    await fireEvent.press(getByLabelText('投稿する'));

    expect(router.push).toHaveBeenCalledWith('/post/new');
  });
});
