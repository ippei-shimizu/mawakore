import type { AccentColor } from '@/constants/theme';

/**
 * 棚・シリーズ・アイテムのドメイン型（PRD §1「全体構造」／§2.3「記録項目」／
 * §4「シリーズ・コンプ管理」／§5「棚」）。
 *
 * Supabase未構築のため、いまはモックデータの形をそのまま表している。
 * RPC接続時は `packages/shared` の生成型から組み立て直す（AGENTS.md「機能をまたぐ共有コードの置き場所」）。
 * 他featureがこの型を必要とする場合は、`features/shelf/types` を直接importしてよい。
 */

/**
 * 積み上げ・棚に並ぶ1アイテム。1アイテム＝切り抜き済みの写真1枚（PRD §1）。
 *
 * **名前・入手場所・メモは持たない**（PRD §2.3）。撮影後の入力をゼロにするための中核的な制約で、
 * アイテムを識別する情報は写真そのものしかない。ダブりも「別の写真がもう1枚ある」だけなので、
 * ダブり数のフィールドは持たずアイテムを2件並べる。
 */
export type CollectionItem = {
  id: string;
  seriesId: string;
  /** 入手日。撮影日時を自動記録する（PRD §2.3）。 */
  acquiredAt: string;
  /**
   * 切り抜き写真が入るまでのプレースホルダの色。
   * 実データ接続時は画像URLに置き換わり、この項目は消える。
   */
  color: AccentColor;
};

/** シリーズ。全種類数は「分かる人だけ」入力するため未設定がありうる（PRD §4）。 */
export type Series = {
  id: string;
  shelfId: string;
  name: string;
  /** 全種類数。任意入力のため `null` がありうる。 */
  totalCount: number | null;
  /** 1回あたりの単価（円）。シリーズ作成時にワンタップ選択（PRD §2.3, §4）。 */
  unitPrice: number;
  /** コンプはユーザーの自己申告（PRD §4）。 */
  isCompleted: boolean;
  accent: AccentColor;
  /** 実際に撮って持っているアイテムだけが入る。未所持の「枠」はここには現れない。 */
  items: CollectionItem[];
};

/** 棚。無料プランは2つまで（PRD §5, §11.2）。公開/非公開は棚ごとに持つ。 */
export type Shelf = {
  id: string;
  name: string;
  isPublic: boolean;
  accent: AccentColor;
  series: Series[];
};

/**
 * 未所持の枠の数（MRD §5.1: 未所持はシルエット表示でコンプ進捗が一目で分かる）。
 *
 * アプリは公式のラインナップデータを持たない（PRD §4「公式データ｜使わない」）ため、
 * 未所持が何であるかは知りようがない。**分かるのは「全種類数 − 持っている数」という個数だけ**で、
 * シルエットはこの個数ぶんの無名の枠として描く。全種類数が未入力なら枠は出せない。
 */
export function missingCount(series: Series): number {
  if (series.totalCount === null) {
    return 0;
  }
  return Math.max(0, series.totalCount - series.items.length);
}

/**
 * コンプ進捗（0〜1）。全種類数が未入力なら分母が無く進捗を出せないので `null` を返す。
 * 呼び出し側は進捗バーを出さず、持っている数だけを見せること。
 */
export function completionRatio(series: Series): number | null {
  if (series.totalCount === null || series.totalCount <= 0) {
    return null;
  }
  return Math.min(1, series.items.length / series.totalCount);
}

/** 累計投資額（円）。アイテム数×単価で自動計算する（PRD §2.3）。 */
export function seriesInvestment(series: Series): number {
  return series.items.length * series.unitPrice;
}

/** 棚に入っているアイテム総数。 */
export function shelfItemCount(shelf: Shelf): number {
  return shelf.series.reduce((total, series) => total + series.items.length, 0);
}
