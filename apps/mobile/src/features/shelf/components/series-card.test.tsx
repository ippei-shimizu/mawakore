import { fireEvent, render } from '@testing-library/react-native';

import type { Series } from '../types';
import { SeriesCard } from './series-card';

const series: Series = {
  id: 'series-test',
  shelfId: 'shelf-test',
  name: 'もちもち動物園',
  totalCount: 3,
  unitPrice: 400,
  isCompleted: false,
  accent: 'coral',
  items: [{ id: 'a', seriesId: 'series-test', acquiredAt: '2026-07-01T12:00:00+09:00', color: 'yellow' }],
};

describe('SeriesCard', () => {
  it('持っているぶんと未所持の枠を合わせて全種類数ぶん並べる（MRD §5.1 シルエット表示）', async () => {
    const { getAllByLabelText } = await render(<SeriesCard series={series} onPress={jest.fn()} />);

    expect(getAllByLabelText('カプセルトイ')).toHaveLength(1);
    expect(getAllByLabelText('未所持のカプセルトイ')).toHaveLength(2);
  });

  it('持っている数と全種類数を単位付きで併記する', async () => {
    const { getByText } = await render(<SeriesCard series={series} onPress={jest.fn()} />);

    // 「1 / 3」と裸の分数にしない。ダブりで全種類数を超えると壊れた進捗に見えるため。
    expect(getByText('1個 / 全3種')).toBeTruthy();
  });

  it('コンプ済みのシリーズはその旨を示す', async () => {
    const { getByText } = await render(<SeriesCard series={{ ...series, isCompleted: true }} onPress={jest.fn()} />);

    expect(getByText('コンプ済')).toBeTruthy();
  });

  it('全種類数が未入力なら進捗バーを出さず、所持数だけを示す（PRD §4: 任意入力）', async () => {
    const { getByText, queryByRole, queryAllByLabelText } = await render(
      <SeriesCard series={{ ...series, totalCount: null }} onPress={jest.fn()} />,
    );

    expect(getByText('1個')).toBeTruthy();
    expect(getByText('全何種か未設定')).toBeTruthy();
    expect(queryByRole('progressbar')).toBeNull();
    // 未所持が何であるかを知る手段が無いので、シルエットも出さない。
    expect(queryAllByLabelText('未所持のカプセルトイ')).toHaveLength(0);
  });

  it('押すとonPressが呼ばれる', async () => {
    const onPress = jest.fn();
    const { getByLabelText } = await render(<SeriesCard series={series} onPress={onPress} />);

    fireEvent.press(getByLabelText('もちもち動物園 1個 / 全3種'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
