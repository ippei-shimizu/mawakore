import { fireEvent, render } from '@testing-library/react-native';
import { router } from 'expo-router';

import { CaptureScreen } from './capture-screen';

/**
 * `useLocalSearchParams` の返り値をテストごとに差し替えるための箱。
 * `fireEvent` は RNTL v14 では非同期（`Promise` を返す）ので、押下は必ず `await` する。
 */
const mockSearchParams: { shelfId?: string } = {};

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
  delete mockSearchParams.shelfId;
});

describe('CaptureScreen', () => {
  it('shelfIdが渡ってきたらその棚に入ることを撮る前に示す（PRD §2.1 棚から撮る）', async () => {
    mockSearchParams.shelfId = 'shelf-desk';

    const { getByText } = await render(<CaptureScreen />);

    expect(getByText('棚から撮る')).toBeTruthy();
    expect(getByText('「デスクの棚」に入ります')).toBeTruthy();
  });

  it('shelfIdが無ければ未分類として積み上げに入ることを示す（PRD §2.1 とりあえず撮る）', async () => {
    const { getByText } = await render(<CaptureScreen />);

    expect(getByText('とりあえず撮る')).toBeTruthy();
    expect(getByText('未分類のまま積み上げに入ります')).toBeTruthy();
  });

  it('知らない棚IDでも撮影を止めず未分類として扱う', async () => {
    mockSearchParams.shelfId = 'shelf-unknown';

    const { getByText } = await render(<CaptureScreen />);

    expect(getByText('未分類のまま積み上げに入ります')).toBeTruthy();
  });

  it('1枚ずつのときは撮ると切り抜き結果と2択を出す（PRD §3）', async () => {
    const { getByLabelText, getByText } = await render(<CaptureScreen />);

    await fireEvent.press(getByLabelText('撮る'));

    expect(getByText('背景を切り抜きました')).toBeTruthy();
    expect(getByText('これでよければ飾る')).toBeTruthy();
    expect(getByText('切り抜きを直す')).toBeTruthy();
  });

  it('飾ると撮影に戻り、飾った数が増える', async () => {
    const { getByLabelText, getByText, queryByText } = await render(<CaptureScreen />);

    await fireEvent.press(getByLabelText('撮る'));
    await fireEvent.press(getByText('これでよければ飾る'));

    expect(queryByText('これでよければ飾る')).toBeNull();
    expect(getByText('1個 飾りました')).toBeTruthy();
  });

  it('連写では確認を挟まず撮り続けられる（PRD §2.2: 待たせない）', async () => {
    const { getByLabelText, getByText, queryByText } = await render(<CaptureScreen />);

    await fireEvent.press(getByText('連写'));
    await fireEvent.press(getByLabelText('連写する'));
    await fireEvent.press(getByLabelText('連写する'));

    expect(queryByText('これでよければ飾る')).toBeNull();
    expect(getByText('2個 飾りました')).toBeTruthy();
  });

  it('切り抜きを直すと手動トリミングへ進む（PRD §3: 必須のフォールバック）', async () => {
    const { getByLabelText, getByText } = await render(<CaptureScreen />);

    await fireEvent.press(getByLabelText('撮る'));
    await fireEvent.press(getByText('切り抜きを直す'));

    expect(router.push).toHaveBeenCalledWith(expect.objectContaining({ pathname: '/capture/crop' }));
  });

  it('自動切り抜きに失敗した回は手動トリミングを促す（PRD §3）', async () => {
    const { getByLabelText, getByText } = await render(<CaptureScreen />);

    // モックは3枚に1枚を失敗にしてあるので、3回目で失敗の見た目に入る。
    await fireEvent.press(getByLabelText('撮る'));
    await fireEvent.press(getByText('これでよければ飾る'));
    await fireEvent.press(getByLabelText('撮る'));
    await fireEvent.press(getByText('これでよければ飾る'));
    await fireEvent.press(getByLabelText('撮る'));

    expect(getByText('うまく切り抜けませんでした')).toBeTruthy();
    expect(getByText('残したいところを枠で囲むと、きれいに飾れます。')).toBeTruthy();
  });
});
