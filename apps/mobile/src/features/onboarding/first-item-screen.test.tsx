import { fireEvent, render } from '@testing-library/react-native';
import { router } from 'expo-router';

import { FirstItemScreen } from './first-item-screen';
import { useOnboardingStore } from './store';

jest.mock('expo-router', () => ({
  router: { push: jest.fn(), replace: jest.fn() },
}));

describe('FirstItemScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useOnboardingStore.getState().reset();
  });

  it('「つづける」でオンボーディング完了を記録して積み上げへ移す', async () => {
    const { getByText } = await render(<FirstItemScreen />);

    fireEvent.press(getByText('つづける'));

    expect(useOnboardingStore.getState().hasCompleted).toBe(true);
    expect(router.replace).toHaveBeenCalledWith('/(tabs)/pit');
  });

  it('押すまでは完了扱いにしない', async () => {
    await render(<FirstItemScreen />);

    expect(useOnboardingStore.getState().hasCompleted).toBe(false);
  });

  it('3ステップの3つ目として表示する', async () => {
    const { getByLabelText } = await render(<FirstItemScreen />);

    expect(getByLabelText('全3ステップ中 3ステップ目')).toBeTruthy();
  });
});
