import { fireEvent, render, waitFor } from '@testing-library/react-native';

import type { CollectionItem } from '@/features/shelf/types';

import { PitBin } from './pit-bin';

const items: CollectionItem[] = [
  { id: 'a', seriesId: 'series-test', acquiredAt: '2026-07-01T12:00:00+09:00', color: 'coral' },
  { id: 'b', seriesId: 'series-test', acquiredAt: '2026-07-02T12:00:00+09:00', color: 'blue' },
  { id: 'c', seriesId: 'unsorted', acquiredAt: '2026-07-03T12:00:00+09:00', color: 'yellow' },
];

/** 箱の大きさは実測に頼っているので、テストでは `onLayout` を手で起こす。 */
function layout(view: Parameters<typeof fireEvent>[0]) {
  fireEvent(view, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 320, height: 400 } } });
}

describe('PitBin', () => {
  it('計測後に全アイテムを箱の中へ並べる', async () => {
    const { getByLabelText, getAllByLabelText } = await render(<PitBin items={items} />);

    layout(getByLabelText('積み上がったカプセルトイ 3個'));

    await waitFor(() => expect(getAllByLabelText('カプセルトイ')).toHaveLength(3));
  });

  it('計測できていないうちは何も並べない（0px幅に置くと全部が重なるため）', async () => {
    const { queryAllByLabelText } = await render(<PitBin items={items} />);

    expect(queryAllByLabelText('カプセルトイ')).toHaveLength(0);
  });

  it('未所持のシルエットは出さない（積み上げは持っているものだけの層）', async () => {
    const { getByLabelText, getAllByLabelText, queryAllByLabelText } = await render(<PitBin items={items} />);

    layout(getByLabelText('積み上がったカプセルトイ 3個'));
    await waitFor(() => expect(getAllByLabelText('カプセルトイ')).toHaveLength(3));

    expect(queryAllByLabelText('未所持のカプセルトイ')).toHaveLength(0);
  });
});
