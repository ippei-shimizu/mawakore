import type { AccentColor } from '@/constants/theme';

/**
 * 棚・シリーズ・アイテムのドメイン型（PRD §1「全体構造」／§4「シリーズ・コンプ管理」／§5「棚」）。
 *
 * Supabase未構築のため、いまはモックデータの形をそのまま表している。
 * RPC接続時は `packages/shared` の生成型から組み立て直す（AGENTS.md「機能をまたぐ共有コードの置き場所」）。
 * 他featureがこの型を必要とする場合は、`features/shelf/types` を直接importしてよい。
 */

/** 積み上げ・棚に並ぶ1アイテム。1アイテム＝切り抜き済みの写真1枚（PRD §1）。 */
export type CollectionItem = {
  id: string;
  seriesId: string;
  name: string;
  color: AccentColor;
  /** 未所持はシルエットで表示する（PRD §3 棚ビュー）。 */
  owned: boolean;
  /** ダブりの数。PRD §6.5「かぶった」の母数になる。 */
  duplicates: number;
};

/** シリーズ。全種類数は「分かる人だけ」入力するため未設定がありうる（PRD §4）。 */
export type Series = {
  id: string;
  shelfId: string;
  name: string;
  /** 全種類数。任意入力のため `null` がありうる。 */
  totalCount: number | null;
  /** 1回あたりの単価（円）。シリーズ作成時にワンタップ選択（PRD §4）。 */
  unitPrice: number;
  /** コンプはユーザーの自己申告（PRD §4）。 */
  isCompleted: boolean;
  accent: AccentColor;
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

/** 所持済みアイテム数。 */
export function ownedCount(series: Series): number {
  return series.items.filter((item) => item.owned).length;
}

/**
 * コンプ進捗（0〜1）。
 * 全種類数が未入力のシリーズは「登録済みのうち何個所持しているか」を進捗とみなす。
 */
export function completionRatio(series: Series): number {
  const denominator = series.totalCount ?? series.items.length;
  if (denominator <= 0) {
    return 0;
  }
  return Math.min(1, ownedCount(series) / denominator);
}

/** 累計投資額（円）。ダブりも1回分として数える（PRD §11「簡易統計」）。 */
export function seriesInvestment(series: Series): number {
  const draws = series.items.reduce((total, item) => total + (item.owned ? 1 + item.duplicates : 0), 0);
  return draws * series.unitPrice;
}

/** 棚に入っているアイテム総数。 */
export function shelfItemCount(shelf: Shelf): number {
  return shelf.series.reduce((total, series) => total + ownedCount(series), 0);
}
