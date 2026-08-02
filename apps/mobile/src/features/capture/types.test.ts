import {
  CROP_FITS,
  cropFitLabel,
  cropInsetRatio,
  destinationLabel,
  firstParam,
  mockShot,
  primaryActionFor,
  resolveCaptureDestination,
} from './types';

const shelves = [
  { id: 'shelf-desk', name: 'デスクの棚' },
  { id: 'shelf-showcase', name: 'ちいさいものだけ' },
];

describe('resolveCaptureDestination', () => {
  it('shelfIdが渡ってきたらその棚が行き先になる（PRD §2.1 棚から撮る）', () => {
    expect(resolveCaptureDestination('shelf-desk', shelves)).toEqual({
      kind: 'shelf',
      shelfId: 'shelf-desk',
      shelfName: 'デスクの棚',
    });
  });

  it('shelfIdが無ければ未分類になる（PRD §2.1 とりあえず撮る）', () => {
    expect(resolveCaptureDestination(undefined, shelves)).toEqual({ kind: 'unsorted' });
  });

  it('知らない棚IDでも撮影を止めず未分類へ落とす（PRD §2.4: 未分類でも積み上げには並ぶ）', () => {
    expect(resolveCaptureDestination('shelf-unknown', shelves)).toEqual({ kind: 'unsorted' });
  });
});

describe('destinationLabel', () => {
  it('棚が決まっていればその棚に入ると示す', () => {
    expect(destinationLabel({ kind: 'shelf', shelfId: 'shelf-desk', shelfName: 'デスクの棚' })).toBe(
      '「デスクの棚」に入ります',
    );
  });

  it('未分類でも積み上げに入ると示す（分類を急かさない）', () => {
    expect(destinationLabel({ kind: 'unsorted' })).toBe('未分類のまま積み上げに入ります');
  });
});

describe('firstParam', () => {
  it('同名クエリが複数あっても先頭だけを見る', () => {
    expect(firstParam(['shelf-desk', 'shelf-showcase'])).toBe('shelf-desk');
  });

  it('空文字は渡ってこなかったのと同じ扱いにする', () => {
    expect(firstParam('')).toBeUndefined();
    expect(firstParam([])).toBeUndefined();
    expect(firstParam(undefined)).toBeUndefined();
  });
});

describe('primaryActionFor', () => {
  it('切り抜けていればそのまま飾るのが主導線', () => {
    expect(primaryActionFor('ready')).toBe('place');
  });

  it('失敗したときだけ手動トリミングが主導線になる（PRD §3: フォールバック）', () => {
    expect(primaryActionFor('failed')).toBe('crop');
  });
});

describe('mockShot', () => {
  it('手動トリミングへ到達できるよう3枚に1枚を失敗にする', () => {
    expect(mockShot(0).cutout).toBe('ready');
    expect(mockShot(1).cutout).toBe('ready');
    expect(mockShot(2).cutout).toBe('failed');
    expect(mockShot(3).cutout).toBe('ready');
  });

  it('IDは撮った順に振る', () => {
    expect(mockShot(0).id).toBe('shot-1');
    expect(mockShot(4).id).toBe('shot-5');
  });
});

describe('cropFit', () => {
  it('寄せるほど枠が内側に入る', () => {
    expect(cropInsetRatio('loose')).toBeLessThan(cropInsetRatio('normal'));
    expect(cropInsetRatio('normal')).toBeLessThan(cropInsetRatio('tight'));
  });

  it('枠の内側の割合は0〜1に収まる', () => {
    for (const fit of CROP_FITS) {
      expect(cropInsetRatio(fit)).toBeGreaterThan(0);
      expect(cropInsetRatio(fit)).toBeLessThan(1);
    }
  });

  it('すべての寄せ具合にラベルがある', () => {
    expect(CROP_FITS.map(cropFitLabel)).toEqual(['ゆったり', 'ふつう', 'よせる']);
  });
});
