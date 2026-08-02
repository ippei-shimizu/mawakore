import { fireEvent, render } from '@testing-library/react-native';

import { PostComposerScreen } from './post-composer-screen';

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

describe('PostComposerScreen', () => {
  it('何も入力しなくても投稿の操作まで進める（PRD §6.3 入力項目はすべて任意・空でも投稿可能）', async () => {
    const { getByText } = await render(<PostComposerScreen />);

    await fireEvent.press(getByText('投稿する'));

    // 送信先が無いことは押す前後どちらでも分かるようにしている。
    expect(getByText('まだ投稿は届きません')).toBeTruthy();
  });

  it('公開範囲は既定値が入った状態で出る（PRD §6.3 既定値を継承）', async () => {
    const { getByRole } = await render(<PostComposerScreen />);

    expect(getByRole('radio', { name: 'フォロワーだけ' })).toBeChecked();
    expect(getByRole('radio', { name: 'だれでも' })).not.toBeChecked();
  });

  it('公開範囲は触ったときだけ変わる', async () => {
    const { getByRole } = await render(<PostComposerScreen />);

    await fireEvent.press(getByRole('radio', { name: '自分だけ' }));

    expect(getByRole('radio', { name: '自分だけ' })).toBeChecked();
    expect(getByRole('radio', { name: 'フォロワーだけ' })).not.toBeChecked();
  });

  it('タグは候補のタップで付け外しできる（PRD §6.3 自由入力を主経路にしない）', async () => {
    const { getByLabelText } = await render(<PostComposerScreen />);

    expect(getByLabelText('#コンプ')).not.toBeSelected();

    await fireEvent.press(getByLabelText('#コンプ'));
    expect(getByLabelText('#コンプ')).toBeSelected();

    await fireEvent.press(getByLabelText('#コンプ'));
    expect(getByLabelText('#コンプ')).not.toBeSelected();
  });

  it('棚から引用するとシリーズ名のタグが自動で付く（PRD §6.3）', async () => {
    const { getByText, getAllByLabelText, getByLabelText, queryByLabelText } = await render(
      <PostComposerScreen />,
    );

    expect(queryByLabelText('#もちもち動物園')).toBeNull();

    await fireEvent.press(getByText('棚から選ぶ'));
    await fireEvent.press(getAllByLabelText('もちもち動物園のアイテムを引用する')[0]);

    expect(getByText('棚から引用')).toBeTruthy();
    // キーボードを開かずにここまで到達できることがこの画面のゴール。
    expect(getByLabelText('#もちもち動物園')).toBeSelected();
  });

  it('引用ははずせる', async () => {
    const { getByText, getAllByLabelText, queryByText } = await render(<PostComposerScreen />);

    await fireEvent.press(getByText('棚から選ぶ'));
    await fireEvent.press(getAllByLabelText('もちもち動物園のアイテムを引用する')[0]);
    await fireEvent.press(getByText('引用をはずす'));

    expect(queryByText('棚から引用')).toBeNull();
    expect(getByText('棚から選ぶ')).toBeTruthy();
  });

  it('自由入力のタグは畳んだ状態から開く二次導線にしてある', async () => {
    const { getByText, getByLabelText, queryByLabelText } = await render(<PostComposerScreen />);

    expect(queryByLabelText('タグを入力')).toBeNull();

    await fireEvent.press(getByText('じぶんで入力して足す'));
    await fireEvent.changeText(getByLabelText('タグを入力'), '設置台メモ');
    await fireEvent.press(getByText('足す'));

    expect(getByLabelText('#設置台メモ')).toBeSelected();
  });

  it('写真の取り込みは未接続なので押せないことを示す', async () => {
    const { getByLabelText } = await render(<PostComposerScreen />);

    expect(getByLabelText('写真を選ぶ（準備中）')).toBeDisabled();
  });
});
