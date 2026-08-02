import { render } from '@testing-library/react-native';

import { mockShelves, mockUnsortedItems } from '@/features/shelf/mock-data';

import { collectPitItems } from './items';
import { PitScreen } from './pit-screen';

describe('PitScreen', () => {
  it('未分類も含めた総数をバッジに出す（PRD §1 積み上げ＝全アイテム）', async () => {
    const total = collectPitItems(mockShelves, mockUnsortedItems).length;
    const { getByText } = await render(<PitScreen />);

    expect(getByText(`${total}個`)).toBeTruthy();
  });

  it('かたむけると転がることを案内する（PRD §3 看板機能）', async () => {
    const { getByText } = await render(<PitScreen />);

    expect(getByText('かたむけると、ジャラっと転がる')).toBeTruthy();
  });

  it('撮影導線を出す（PRD §2.1 とりあえず撮る）', async () => {
    const { getByText } = await render(<PitScreen />);

    expect(getByText('とりあえず撮る')).toBeTruthy();
  });

  it('未分類を急かすバッジを出さない（PRD §2.4）', async () => {
    const { queryByText } = await render(<PitScreen />);

    expect(queryByText('未分類')).toBeNull();
  });
});
