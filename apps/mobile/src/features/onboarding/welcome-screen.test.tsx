import { fireEvent, render } from '@testing-library/react-native';
import { router } from 'expo-router';

import { WelcomeScreen } from './welcome-screen';

jest.mock('expo-router', () => ({
  router: { push: jest.fn(), replace: jest.fn() },
}));

describe('WelcomeScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('「はじめる」でカメラ権限の説明へ進む', async () => {
    const { getByText } = await render(<WelcomeScreen />);

    fireEvent.press(getByText('はじめる'));

    expect(router.push).toHaveBeenCalledWith('/(onboarding)/camera');
  });

  it('3ステップの1つ目として表示する', async () => {
    const { getByLabelText } = await render(<WelcomeScreen />);

    expect(getByLabelText('全3ステップ中 1ステップ目')).toBeTruthy();
  });
});
