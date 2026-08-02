import { fireEvent, render } from '@testing-library/react-native';

import { Button, ButtonText } from './button';

describe('Button', () => {
  it('ButtonTextで渡した文字列を表示する', async () => {
    const { getByText } = await render(
      <Button>
        <ButtonText>はじめる</ButtonText>
      </Button>,
    );

    expect(getByText('はじめる')).toBeTruthy();
  });

  it('押すとonPressが呼ばれる', async () => {
    const onPress = jest.fn();
    const { getByRole } = await render(
      <Button onPress={onPress}>
        <ButtonText>つづける</ButtonText>
      </Button>,
    );

    fireEvent.press(getByRole('button'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('disabledのときは押してもonPressが呼ばれない', async () => {
    const onPress = jest.fn();
    const { getByRole } = await render(
      <Button disabled onPress={onPress}>
        <ButtonText>つづける</ButtonText>
      </Button>,
    );

    fireEvent.press(getByRole('button'));

    expect(onPress).not.toHaveBeenCalled();
    expect(getByRole('button').props.accessibilityState).toEqual({ disabled: true });
  });
});
