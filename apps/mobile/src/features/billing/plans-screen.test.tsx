import { fireEvent, render } from '@testing-library/react-native';

import { PlansScreen } from './plans-screen';

jest.mock('expo-router', () => ({
  router: {
    push: jest.fn(),
    back: jest.fn(),
    replace: jest.fn(),
    canGoBack: jest.fn(() => true),
  },
}));

describe('PlansScreen', () => {
  it('月額¥300・年額¥2,900をPRD §11どおりに出す', async () => {
    const { getByText } = await render(<PlansScreen />);

    expect(getByText('¥2,900／年')).toBeTruthy();
    expect(getByText('¥300／月')).toBeTruthy();
  });

  it('年額のお得さを月あたり換算と割引率で示す（MRD §9.4.2）', async () => {
    const { getByText } = await render(<PlansScreen />);

    expect(getByText('月あたり¥242・年間¥700おトク')).toBeTruthy();
    expect(getByText('19%オフ')).toBeTruthy();
  });

  it('価格アンカーはカプセルトイ1回分で示す（商標にあたる語は使わない）', async () => {
    const { getByText, queryByText } = await render(<PlansScreen />);

    expect(getByText('カプセルトイ1回分で、棚もテーマも無制限に')).toBeTruthy();
    expect(queryByText(/ガチャ|ガシャ|GACHA/i)).toBeNull();
  });

  it('飾ること自体は無料のままだと明示する（PRD §11.2: コアループは有料化しない）', async () => {
    const { getByText } = await render(<PlansScreen />);

    expect(getByText('飾ること自体は、無料のままずっと無制限です')).toBeTruthy();
  });

  it('既定の選択は年額（MRD §9.4.2）', async () => {
    const { getByLabelText } = await render(<PlansScreen />);

    expect(getByLabelText('年額プラン ¥2,900／年').props.accessibilityState.selected).toBe(true);
    expect(getByLabelText('月額プラン ¥300／月').props.accessibilityState.selected).toBe(false);
  });

  it('月額プランを選ぶと選択が移る', async () => {
    const { getByLabelText } = await render(<PlansScreen />);

    await fireEvent.press(getByLabelText('月額プラン ¥300／月'));

    expect(getByLabelText('月額プラン ¥300／月').props.accessibilityState.selected).toBe(true);
    expect(getByLabelText('年額プラン ¥2,900／年').props.accessibilityState.selected).toBe(false);
  });

  it('無料と有料の違いを出す（PRD §11.2: 棚は無料2つまで）', async () => {
    const { getByText, getAllByText } = await render(<PlansScreen />);

    expect(getByText('棚の作成')).toBeTruthy();
    expect(getByText('2つまで')).toBeTruthy();
    expect(getByText('着せ替えテーマ')).toBeTruthy();
    expect(getByText('全テーマ解放')).toBeTruthy();
    expect(getByText('非表示')).toBeTruthy();
    // 「無制限」は棚の有料側と、コアループの無料/有料の両方に出る。
    expect(getAllByText('無制限').length).toBeGreaterThanOrEqual(2);
  });

  it('コアループとSNS機能は有料でしか使えないように見せない（PRD §11.2の原則）', async () => {
    const { getAllByText, getByText } = await render(<PlansScreen />);

    expect(getAllByText('無料のまま')).toHaveLength(2);
    expect(getByText('撮る・切り抜く・飾るとSNS機能は、無料のままずっと制限しません。')).toBeTruthy();
  });

  it('購入処理が未接続であることを押す前から示す', async () => {
    const { getByText } = await render(<PlansScreen />);

    expect(getByText('購入処理は未接続（見た目を確認するためのプレースホルダ）')).toBeTruthy();
  });

  it('「はじめる」を押しても購入されない', async () => {
    const { getByText } = await render(<PlansScreen />);

    await fireEvent.press(getByText('はじめる'));

    expect(getByText('まだ購入できません。課金の接続（RevenueCat）は別issueで入ります。')).toBeTruthy();
  });

  it('購入復元の導線がある（PRD §11）', async () => {
    const { getByText } = await render(<PlansScreen />);

    await fireEvent.press(getByText('購入を復元'));

    expect(getByText('まだ復元できません。課金の接続（RevenueCat）は別issueで入ります。')).toBeTruthy();
  });
});
