import type { AccentColor } from '@/constants/theme';
import { AccentColorNames } from '@/constants/theme';
import type { Shelf } from '@/features/shelf/types';

/**
 * 撮影・登録のドメイン型（PRD §2「撮影・登録」／§3「看板機能」）。
 *
 * **自動切り抜き（Vision framework）そのものはこのissueのスコープ外**で、
 * ここにあるのは「撮る → 切り抜かれる → 飾る」という導線を画面として確定させるための型と、
 * その導線が仕様どおりに分岐することを式にしたものだけ。実際の切り抜きは
 * `apps/mobile/modules/background-removal/README.md` のPoCを経た別issueで入る。
 */

/**
 * 撮り方（PRD §2.2「一括登録」）。
 *
 * - `single`: 1枚撮って切り抜き結果を確認してから飾る
 * - `burst`: 連写。「撮る → 即カメラに戻る」を繰り返し、切り抜きは裏で走らせて待たせない
 *
 * ライブラリからの複数選択取り込み（PRD §2.2 C）も採用済みだが、写真ライブラリへの
 * アクセスとセットで実装するため、ここではモードとして持たない。
 */
export type CaptureMode = 'single' | 'burst';

/** 自動切り抜きの結果。`failed` のときだけ手動トリミングへ倒す（PRD §3）。 */
export type CutoutStatus = 'ready' | 'failed';

/**
 * 撮った1枚。
 *
 * アイテムは名前も入手場所も持たない（PRD §2.3「記録項目」）ので、
 * 切り抜き写真が入るまでの見分けは色だけ——`features/shelf/types` の `CollectionItem` と同じ考え方。
 */
export type CapturedShot = {
  id: string;
  color: AccentColor;
  cutout: CutoutStatus;
};

/**
 * 撮ったものの行き先（PRD §2.1「2つの入り口」）。
 *
 * `shelf` は「棚から撮る」——撮影前にシリーズが確定しているので撮影後の入力が要らない。
 * `unsorted` は「とりあえず撮る」——未分類のまま積み上げに入る（PRD §2.4）。
 */
export type CaptureDestination =
  | { kind: 'shelf'; shelfId: string; shelfName: string }
  | { kind: 'unsorted' };

/** 手動トリミングの枠の寄せ具合（PRD §3 のフォールバック画面用）。 */
export type CropFit = 'loose' | 'normal' | 'tight';

export const CROP_FITS: readonly CropFit[] = ['loose', 'normal', 'tight'];

/** トリミング枠の既定値。「やり直す」はここへ戻す。 */
export const DEFAULT_CROP_FIT: CropFit = 'normal';

/**
 * `useLocalSearchParams` は同名クエリが複数あると配列を返すため、先頭だけを見る。
 * 空文字は「渡ってこなかった」と同じ扱いにする（`?shelfId=` を棚指定と誤解しないため）。
 */
export function firstParam(value: string | string[] | undefined): string | undefined {
  const first = Array.isArray(value) ? value[0] : value;
  return first === undefined || first === '' ? undefined : first;
}

/**
 * `shelfId` クエリから行き先を決める（PRD §2.1）。
 *
 * 知らない棚IDが来たときに撮影を止めないのが肝で、未分類へ落とす。未分類でも
 * 積み上げには普通に並ぶ（PRD §2.4）ため、ユーザーが失うものは無い。
 */
export function resolveCaptureDestination(
  shelfId: string | undefined,
  shelves: readonly Pick<Shelf, 'id' | 'name'>[],
): CaptureDestination {
  if (shelfId === undefined) {
    return { kind: 'unsorted' };
  }

  const shelf = shelves.find((candidate) => candidate.id === shelfId);
  if (shelf === undefined) {
    return { kind: 'unsorted' };
  }

  return { kind: 'shelf', shelfId: shelf.id, shelfName: shelf.name };
}

/** 撮る前に行き先を見せる文言。撮影後に入力させない（PRD §2.1）ぶん、前もって示す。 */
export function destinationLabel(destination: CaptureDestination): string {
  return destination.kind === 'shelf'
    ? `「${destination.shelfName}」に入ります`
    : '未分類のまま積み上げに入ります';
}

/**
 * 切り抜き結果を確認する画面で、どちらを主導線にするか（PRD §3）。
 *
 * 手動トリミングは**失敗時のフォールバック**であって通常導線ではないので、
 * 成功していれば「飾る」を主にし、失敗したときだけ「切り抜きを直す」を主に入れ替える。
 */
export function primaryActionFor(cutout: CutoutStatus): 'place' | 'crop' {
  return cutout === 'failed' ? 'crop' : 'place';
}

/**
 * 撮影のモック。カメラ（`expo-camera`）も切り抜きも未接続なので、
 * シャッターを押したことにして1枚ぶんの結果を作る。
 *
 * **3枚に1枚を失敗にしてある。** 手動トリミングはPRD §3で必須とされた導線であり、
 * 実装が入るまでシミュレータから到達できないと見た目の確認ができないため。
 */
export function mockShot(index: number): CapturedShot {
  return {
    id: `shot-${index + 1}`,
    color: AccentColorNames[index % AccentColorNames.length],
    cutout: index % 3 === 2 ? 'failed' : 'ready',
  };
}

/** トリミング枠のラベル。実機ではハンドルのドラッグで決めるものの言い換え。 */
export function cropFitLabel(fit: CropFit): string {
  switch (fit) {
    case 'loose':
      return 'ゆったり';
    case 'normal':
      return 'ふつう';
    case 'tight':
      return 'よせる';
  }
}

/**
 * トリミング枠を写真の縁からどれだけ内側に入れるか（0〜1）。
 *
 * ドラッグで自由に決められるようになるまでの繋ぎ。枠の見た目と
 * 「やり直す／これで決定」の導線を確定させるのが目的なので、離散的な3段階で足りる。
 */
export function cropInsetRatio(fit: CropFit): number {
  switch (fit) {
    case 'loose':
      return 0.06;
    case 'normal':
      return 0.14;
    case 'tight':
      return 0.24;
  }
}
