import { fireEvent, render } from '@testing-library/react-native';

import { UNKNOWN_ITEM_NAME } from '../mock-data';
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
  items: [
    { id: 'a', seriesId: 'series-test', name: 'もちカピバラ', color: 'yellow', owned: true, duplicates: 0 },
    { id: 'b', seriesId: 'series-test', name: 'もちアルパカ', color: 'coral', owned: false, duplicates: 0 },
  ],
};

describe('SeriesCard', () => {
  it('所持済みアイテムは名前を出し、未所持は伏せる（PRD §3 シルエット表示）', async () => {
    const { getByText, queryByText, getAllByText } = await render(<SeriesCard series={series} onPress={jest.fn()} />);

    expect(getByText('もちカピバラ')).toBeTruthy();
    expect(queryByText('もちアルパカ')).toBeNull();
    // 未所持1件 + 未登録の1枠（全3種のうち2件しか登録がない）で伏せ字は2つ。
    expect(getAllByText(UNKNOWN_ITEM_NAME)).toHaveLength(2);
  });

  it('コンプ進捗を「所持数 / 全種類数」で示す', async () => {
    const { getByText } = await render(<SeriesCard series={series} onPress={jest.fn()} />);

    expect(getByText('1 / 3')).toBeTruthy();
  });

  it('コンプ済みのシリーズはその旨を示す', async () => {
    const { getByText } = await render(<SeriesCard series={{ ...series, isCompleted: true }} onPress={jest.fn()} />);

    expect(getByText('コンプ済')).toBeTruthy();
  });

  it('全種類数が未入力なら所持数だけを示す（PRD §4: 任意入力）', async () => {
    const { getByText } = await render(<SeriesCard series={{ ...series, totalCount: null }} onPress={jest.fn()} />);

    expect(getByText('1個')).toBeTruthy();
  });

  it('押すとonPressが呼ばれる', async () => {
    const onPress = jest.fn();
    const { getByLabelText } = await render(<SeriesCard series={series} onPress={onPress} />);

    fireEvent.press(getByLabelText('もちもち動物園 1 / 3'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
