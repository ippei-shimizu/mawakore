import { fireEvent, render } from '@testing-library/react-native';
import { router } from 'expo-router';

import { CropScreen } from './crop-screen';

/** `fireEvent` は RNTL v14 では非同期（`Promise` を返す）ので、押下は必ず `await` する。 */
const mockSearchParams: { color?: string } = {};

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
  delete mockSearchParams.color;
});

describe('CropScreen', () => {
  it('残す範囲を枠で決めることと、やり直し・確定の出口を出す（PRD §3: フォールバックは必須）', async () => {
    const { getByText } = await render(<CropScreen />);

    expect(getByText('残したいところを枠で囲みます。まわりの余計なものは切り落とされます。')).toBeTruthy();
    expect(getByText('やり直す')).toBeTruthy();
    expect(getByText('これで決定')).toBeTruthy();
  });

  it('枠の寄せ具合は既定の「ふつう」から始まる', async () => {
    const { getByRole } = await render(<CropScreen />);

    expect(getByRole('radio', { name: 'ふつう', checked: true })).toBeTruthy();
  });

  it('寄せ具合を選ぶと枠がそれに変わる', async () => {
    const { getByRole, getByText } = await render(<CropScreen />);

    await fireEvent.press(getByText('よせる'));

    expect(getByRole('radio', { name: 'よせる', checked: true })).toBeTruthy();
    expect(getByRole('radio', { name: 'ふつう', checked: false })).toBeTruthy();
  });

  it('やり直すと既定の枠に戻る', async () => {
    const { getByRole, getByText } = await render(<CropScreen />);

    await fireEvent.press(getByText('よせる'));
    await fireEvent.press(getByText('やり直す'));

    expect(getByRole('radio', { name: 'ふつう', checked: true })).toBeTruthy();
  });

  it('決定すると元の画面へ戻る（撮ったものを行き止まりにしない）', async () => {
    const { getByText } = await render(<CropScreen />);

    await fireEvent.press(getByText('これで決定'));

    expect(router.back).toHaveBeenCalledTimes(1);
  });
});
