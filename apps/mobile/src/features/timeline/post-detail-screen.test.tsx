import { fireEvent, render } from '@testing-library/react-native';

import { PostDetailScreen } from './post-detail-screen';

/** `useLocalSearchParams` の返り値をテストごとに差し替えるための箱。 */
const mockSearchParams: { id?: string } = {};

jest.mock('expo-router', () => ({
  router: {
    push: jest.fn(),
    back: jest.fn(),
    replace: jest.fn(),
    canGoBack: jest.fn(() => true),
  },
  useLocalSearchParams: () => mockSearchParams,
}));

beforeEach(() => {
  jest.clearAllMocks();
  mockSearchParams.id = 'post-1';
});

describe('PostDetailScreen', () => {
  it('投稿の本文・引用・コメントを出す（PRD §6.6 コメントはMVP必須）', async () => {
    const { getByText } = await render(<PostDetailScreen />);

    expect(getByText('もちもち動物園ぜんぶ揃った〜！ 最後のひとつが遠かった…… ようやくコンプです')).toBeTruthy();
    expect(getByText('棚から引用')).toBeTruthy();
    expect(getByText('コメント 3')).toBeTruthy();
    expect(getByText('おめでとうございます！ どこで見つけましたか？ ずっと探してます')).toBeTruthy();
  });

  it('リアクションは7種類すべてを数と一緒に出す（PRD §6.5 種類ごとに数を表示する）', async () => {
    const { getByText } = await render(<PostDetailScreen />);

    expect(getByText('神引き 12')).toBeTruthy();
    // 押されていない種類は0のまま並ぶ。0が数字だけになって漏れないことも兼ねて確認する。
    expect(getByText('沼 0')).toBeTruthy();
  });

  it('いいねを押すと数が増え、押し直すと戻る（PRD §6.5）', async () => {
    const { getByLabelText } = await render(<PostDetailScreen />);

    await fireEvent.press(getByLabelText('いいね 42'));
    expect(getByLabelText('いいね 43')).toBeTruthy();

    await fireEvent.press(getByLabelText('いいね 43'));
    expect(getByLabelText('いいね 42')).toBeTruthy();
  });

  it('スタンプは1投稿につき1種類だけ押せる', async () => {
    const { getByLabelText } = await render(<PostDetailScreen />);

    await fireEvent.press(getByLabelText('神引き 12'));
    expect(getByLabelText('神引き 13')).toBeTruthy();

    // 別の種類に押し替えると、前に押していたぶんは戻る。
    await fireEvent.press(getByLabelText('沼 0'));
    expect(getByLabelText('神引き 12')).toBeTruthy();
    expect(getByLabelText('沼 1')).toBeTruthy();
  });

  it('コメントを送ると一覧に増える（保存はされない）', async () => {
    const { getByLabelText, getByText } = await render(<PostDetailScreen />);

    await fireEvent.changeText(getByLabelText('コメントを入力'), 'それ、南口の店にもありましたよ');
    await fireEvent.press(getByLabelText('コメントを送る'));

    expect(getByText('それ、南口の店にもありましたよ')).toBeTruthy();
    expect(getByText('コメント 4')).toBeTruthy();
  });

  it('いいね0・リアクション0・コメント0の投稿でも壊れない', async () => {
    mockSearchParams.id = 'post-4';

    const { getByLabelText, getByText } = await render(<PostDetailScreen />);

    expect(getByLabelText('いいね 0')).toBeTruthy();
    expect(getByText('神引き 0')).toBeTruthy();
    expect(getByText('コメント 0')).toBeTruthy();
    expect(getByText('まだコメントはありません。最初のひとことをどうぞ。')).toBeTruthy();
  });

  it('本文が空の投稿でも表示できる（PRD §6.3 空でも投稿可能）', async () => {
    mockSearchParams.id = 'post-5';

    const { getByText } = await render(<PostDetailScreen />);

    expect(getByText('ころもち')).toBeTruthy();
    expect(getByText('#今日の戦利品')).toBeTruthy();
  });

  it('知らないIDなら見つからない旨を出す', async () => {
    mockSearchParams.id = 'post-unknown';

    const { getByText } = await render(<PostDetailScreen />);

    expect(getByText('投稿が見つかりません')).toBeTruthy();
  });

  it('通報・ブロックは入り口だけで、まだ押せないことを示す（PRD §6.7）', async () => {
    const { getByLabelText, getByText } = await render(<PostDetailScreen />);

    await fireEvent.press(getByLabelText('この投稿のメニュー'));

    expect(getByText('通報とブロックは準備中です。リリースまでに使えるようにします。')).toBeTruthy();
    expect(getByLabelText('通報する（準備中）')).toBeDisabled();
  });
});
