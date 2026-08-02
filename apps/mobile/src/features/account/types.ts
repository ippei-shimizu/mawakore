import type { AccentColor } from '@/constants/theme';
import type { CollectionItem, Shelf } from '@/features/shelf/types';
import { seriesInvestment, shelfItemCount } from '@/features/shelf/types';

/**
 * マイページのドメイン型（PRD §6.1「プロフィールは公開棚のショールームを兼ねる」／§11「簡易統計」）。
 *
 * コレクションそのもの（棚・シリーズ・アイテム）は `features/shelf/types` が持ち主で、
 * ここはそれを集計した「自分についての数字」だけを扱う。
 */

/**
 * 自分のアカウント。
 *
 * 鍵アカウント設定（PRD §6.1）とフォロー機能（§6.2）は別issueの範囲なので、
 * ここにあるフォロー系の数はまだ**表示のためだけの値**で、実データの出どころは無い。
 */
export type AccountProfile = {
  displayName: string;
  /** `@` を除いたハンドル。表示時に付ける。 */
  handle: string;
  accent: AccentColor;
  followerCount: number;
  followingCount: number;
  /** 有料プランか（PRD §11.2）。統計を「簡易のみ／フル」で出し分けるのに使う。 */
  isPaidPlan: boolean;
};

/**
 * マイページに出す統計。すべてコレクションから導出できる値で、保存はしない。
 * PRD §11 の「簡易統計（累計投資額・コンプ数）」がこの範囲にあたる。
 */
export type CollectionStats = {
  /** 積み上げに並ぶアイテム総数。未分類も含む（PRD §2.4: 未分類も普通に表示される）。 */
  itemCount: number;
  shelfCount: number;
  /** 公開設定の棚の数。他の人に見えうるのはここだけ（PRD §6.1）。 */
  publicShelfCount: number;
  /** 累計投資額（円）。アイテム数×単価の合計（PRD §2.3）。 */
  totalInvestment: number;
  /** コンプ済みのシリーズ数。コンプはユーザーの自己申告（PRD §4）。 */
  completedSeriesCount: number;
};

/**
 * 棚と未分類アイテムから統計を集計する。
 *
 * 派生値の定義は `features/shelf/types` が持っているので、そこの関数をそのまま使う
 * （同じ計算を2箇所に書くと片方だけ直されて食い違う）。
 *
 * **未分類アイテムは投資額に入らない。** 価格はシリーズ単位でしか持たない仕様のため
 * （PRD §2.3）、シリーズに属さないアイテムの単価は原理的に分からない。
 */
export function collectionStats(
  shelves: readonly Shelf[],
  unsortedItems: readonly CollectionItem[],
): CollectionStats {
  const allSeries = shelves.flatMap((shelf) => shelf.series);

  return {
    itemCount: shelves.reduce((total, shelf) => total + shelfItemCount(shelf), 0) + unsortedItems.length,
    shelfCount: shelves.length,
    publicShelfCount: shelves.filter((shelf) => shelf.isPublic).length,
    totalInvestment: allSeries.reduce((total, series) => total + seriesInvestment(series), 0),
    completedSeriesCount: allSeries.filter((series) => series.isCompleted).length,
  };
}

/**
 * 金額の表示。
 *
 * `toLocaleString` を使わないのは、Hermes の Intl 実装と Node（テスト環境）で
 * 結果が揃う保証が無いため。桁区切りだけなので自前で足りる。
 */
export function formatYen(amount: number): string {
  return `¥${Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
}
