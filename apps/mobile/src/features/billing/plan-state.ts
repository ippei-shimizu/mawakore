/**
 * 「いまどのプランを使っているか」の唯一の定義元。
 *
 * プランという概念はbillingが所有し、account（詳細統計の訴求）とsettings（テーマの解放判定）が
 * 参照する。**同じ状態を各featureが別々の型で持たないこと**——片方だけ有料に切り替えると
 * 「テーマは全解放なのにマイページには有料への訴求が出続ける」といった食い違いが起きる。
 *
 * RevenueCatとの連携（PRD §11）は別issueのため、**まだどこにも接続していない固定値**。
 * 無料プランでの見え方を確かめるために `free` を置いている。
 */

export type PlanTier = 'free' | 'paid';

export const CURRENT_PLAN: PlanTier = 'free';

export function isPaidPlan(plan: PlanTier): boolean {
  return plan === 'paid';
}
