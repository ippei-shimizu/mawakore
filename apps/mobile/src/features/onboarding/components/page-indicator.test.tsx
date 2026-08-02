import { render } from '@testing-library/react-native';

import { OnboardingStepCount, PageIndicator } from './page-indicator';

describe('PageIndicator', () => {
  it('オンボーディングの画面数ぶんの点を出す', async () => {
    const { getAllByTestId } = await render(<PageIndicator current={0} />);

    expect(getAllByTestId('page-indicator-dot')).toHaveLength(OnboardingStepCount);
  });

  it('現在位置を1始まりで読み上げに出す', async () => {
    const { getByLabelText } = await render(<PageIndicator current={1} />);

    expect(getByLabelText('全3ステップ中 2ステップ目')).toBeTruthy();
  });
});
