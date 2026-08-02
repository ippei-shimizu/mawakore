import { fireEvent, render } from '@testing-library/react-native';
import { router } from 'expo-router';

import { CameraPermissionScreen } from './camera-permission-screen';

jest.mock('expo-router', () => ({
  router: { push: jest.fn(), replace: jest.fn() },
}));

describe('CameraPermissionScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // 権限を断っても流れを止めない（PRD §7.1: ゴールは初回セッション内に1個飾ること）。
  it.each(['カメラを許可する', 'あとで設定する'])('「%s」でも次の画面へ進む', async (label) => {
    const { getByText } = await render(<CameraPermissionScreen />);

    fireEvent.press(getByText(label));

    expect(router.push).toHaveBeenCalledWith('/(onboarding)/first-item');
  });

  it('3ステップの2つ目として表示する', async () => {
    const { getByLabelText } = await render(<CameraPermissionScreen />);

    expect(getByLabelText('全3ステップ中 2ステップ目')).toBeTruthy();
  });
});
