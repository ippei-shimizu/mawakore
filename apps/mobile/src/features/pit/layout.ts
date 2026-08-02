import type { AccentColor } from '@/constants/theme';
import type { CollectionItem } from '@/features/shelf/types';

/**
 * 積み上げビューの静的な配置計算（issue #11）。
 *
 * 本来の積み上げは物理演算で位置が決まる（PRD §3、Design Doc §4.2）が、その成立性は
 * Design Doc §9 でPoC必須の最大リスク項目として残っている。ここでは「積み上がった結果の
 * 見た目」だけを先に確定させるため、**アイテムidから決まる擬似乱数**で位置を決める。
 *
 * `Math.random()` を使わないのは、再レンダリングのたびに山が組み替わってしまうため。
 * 同じアイテム集合なら常に同じ絵になることは `layout.test.ts` で担保する。
 */

export type PitPlacement = {
  id: string;
  color: AccentColor;
  /** 箱の内側の左上を原点とした位置（px）。 */
  x: number;
  y: number;
  /** 傾き（度）。無造作に転がっている感じを出す。 */
  rotation: number;
};

export type PitLayoutOptions = {
  /** 箱の内側の幅（px）。計測前は0が来るので、その場合は何も置かない。 */
  width: number;
  height: number;
  itemSize: number;
};

/** 列ピッチ。1未満にして横に食い込ませ、整列ではなく「詰まっている」状態に見せる。 */
const COLUMN_PITCH_RATIO = 0.78;
/** 段ピッチ。カプセルの半分よりやや高く重ねると、下の段が覗いて山の厚みが出る。 */
const ROW_PITCH_RATIO = 0.58;
/** 傾きの振れ幅（度）。 */
const MAX_ROTATION = 26;
/** 位置の揺らぎ幅（アイテムサイズに対する比）。格子に見えないようにするためだけのもの。 */
const JITTER_RATIO = 0.14;

export function computePitLayout(
  items: readonly CollectionItem[],
  { width, height, itemSize }: PitLayoutOptions,
): PitPlacement[] {
  if (width <= 0 || height <= 0 || itemSize <= 0) {
    return [];
  }

  const columnPitch = itemSize * COLUMN_PITCH_RATIO;
  const rowPitch = itemSize * ROW_PITCH_RATIO;
  const columns = Math.max(1, Math.floor(width / columnPitch));
  const rows = Math.max(1, Math.floor((height - itemSize) / rowPitch) + 1);

  // 表示上限は「箱に収まる段数×列数」。
  // アイテム数の上限そのものはPoCの実測待ち（Design Doc §9、`features/pit/README.md`）なので、
  // ここでは箱からはみ出す絵を出さないための幾何的な上限だけを置く。あふれた場合は
  // **新しいものを残す**（山の上に積まれるはずのものが消えると増えた実感が損なわれるため）。
  const capacity = columns * rows;
  const visible = items.length > capacity ? items.slice(items.length - capacity) : items;

  // 余った横幅を左右に振り分けて山を中央に寄せる。
  const offsetX = Math.max(0, (width - columns * columnPitch) / 2);
  const jitter = itemSize * JITTER_RATIO;

  return visible.map((item, index) => {
    const row = Math.floor(index / columns);
    const column = index % columns;
    // 奇数段は半列ぶんずらす。真上に積むと整然としたグリッドに見えてしまう。
    const stagger = row % 2 === 0 ? 0 : columnPitch / 2;

    const x = offsetX + column * columnPitch + stagger + signed(item.id, 'x') * jitter;
    // 配列の先頭（＝古いもの）が箱の底。段が上がるほどyが小さくなる。
    const y = height - itemSize - row * rowPitch + signed(item.id, 'y') * jitter;

    return {
      id: item.id,
      color: item.color,
      x: clamp(x, 0, width - itemSize),
      y: clamp(y, 0, height - itemSize),
      rotation: signed(item.id, 'r') * MAX_ROTATION,
    };
  });
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

/** -1〜1の決定的な値。同じ種なら常に同じ値を返す。 */
function signed(id: string, salt: string): number {
  return pseudoRandom(`${id}:${salt}`) * 2 - 1;
}

/** 0以上1未満の決定的な擬似乱数（FNV-1aハッシュを正規化したもの）。 */
function pseudoRandom(seed: string): number {
  let hash = 2166136261;
  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) / 2 ** 32;
}
