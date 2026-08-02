import { fireEvent, render } from '@testing-library/react-native';

import { SeriesDetailScreen } from './series-detail-screen';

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
  delete mockSearchParams.id;
});

describe('SeriesDetailScreen', () => {
  it('進捗バーと、持っている数・全種類数の併記を出す（PRD §4）', async () => {
    mockSearchParams.id = 'series-mochi-zoo';

    const { getByLabelText, getByText } = await render(<SeriesDetailScreen />);

    // 「7 / 8」と裸の分数にしない。数えられるのは撮った枚数で、ダブりを含むと
    // 全種類数を超えうる（PRD §2.3）ため、単位で意味を分ける。
    expect(getByText('7個 / 全8種')).toBeTruthy();
    expect(getByLabelText('もちもち動物園のコンプ進捗')).toBeTruthy();
  });

  it('単価と投資額を出す（PRD §2.3: アイテム数×単価で自動計算）', async () => {
    mockSearchParams.id = 'series-mochi-zoo';

    const { getByText } = await render(<SeriesDetailScreen />);

    expect(getByText('単価 ¥400')).toBeTruthy();
    expect(getByText('投資額 ¥2,800')).toBeTruthy();
  });

  it('未所持ぶんを無名のシルエットとして並べる（MRD §5.1）', async () => {
    mockSearchParams.id = 'series-mochi-zoo';

    const { getAllByLabelText } = await render(<SeriesDetailScreen />);

    expect(getAllByLabelText('カプセルトイ')).toHaveLength(7);
    expect(getAllByLabelText('未所持のカプセルトイ')).toHaveLength(1);
  });

  it('全種類数が未入力なら進捗バーを出さず、所持数だけを出す（PRD §4: 任意入力）', async () => {
    mockSearchParams.id = 'series-deep-sea';

    const { getByText, queryAllByLabelText, queryByLabelText } = await render(<SeriesDetailScreen />);

    expect(getByText('3個')).toBeTruthy();
    expect(getByText('全何種かは未設定です。分かったときに設定すると、ここに進捗が出ます。')).toBeTruthy();
    expect(queryByLabelText('深海生物コレクションのコンプ進捗')).toBeNull();
    // 未所持が何個かも分からないので、シルエットも出さない。
    expect(queryAllByLabelText('未所持のカプセルトイ')).toHaveLength(0);
  });

  it('コンプは自己申告で、押すとその場で記録済みになる（PRD §4）', async () => {
    mockSearchParams.id = 'series-mochi-zoo';

    const { getByText, queryByText } = await render(<SeriesDetailScreen />);

    await fireEvent.press(getByText('コンプした！と記録する'));

    expect(getByText('コンプ済み')).toBeTruthy();
    expect(queryByText('コンプした！と記録する')).toBeNull();
  });

  it('すでにコンプ済みのシリーズは記録を取り消せる', async () => {
    mockSearchParams.id = 'series-sleepy-cats';

    const { getByText } = await render(<SeriesDetailScreen />);

    expect(getByText('コンプ済み')).toBeTruthy();

    await fireEvent.press(getByText('記録を取り消す'));

    expect(getByText('コンプした！と記録する')).toBeTruthy();
  });

  it('コンプの記録がまだ保存されないことを画面上で断る', async () => {
    mockSearchParams.id = 'series-mochi-zoo';

    const { getByText } = await render(<SeriesDetailScreen />);

    expect(getByText('コンプかどうかは自分で決められます。この記録はまだ保存されません（モックデータ）。')).toBeTruthy();
  });

  it('知らないIDなら行き止まりにせず棚へ戻す導線を出す', async () => {
    mockSearchParams.id = 'series-unknown';

    const { getByText } = await render(<SeriesDetailScreen />);

    expect(getByText('このシリーズは見つかりませんでした')).toBeTruthy();
    expect(getByText('棚へ戻る')).toBeTruthy();
  });

  it('IDが渡ってこない場合も同じ扱いにする', async () => {
    const { getByText } = await render(<SeriesDetailScreen />);

    expect(getByText('このシリーズは見つかりませんでした')).toBeTruthy();
  });
});
