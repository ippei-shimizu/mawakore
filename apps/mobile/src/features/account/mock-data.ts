import { CURRENT_PLAN, isPaidPlan } from '@/features/billing/plan-state';

import type { AccountProfile } from './types';

/**
 * Supabase未構築のあいだ、マイページを動かすためのモック。
 *
 * コレクション由来の数（積み上げ数・棚数・投資額）は `features/shelf/mock-data` から
 * 計算できるのでここには置かない。ここに置くのは**まだデータの出どころが無いものだけ**——
 * フォロー機能（PRD §6.2）が別issueのため、フォロワー・フォロー数がそれにあたる。
 *
 * 表示名・ハンドルはいずれも架空のもの。実在のアカウントは使わない。
 */
export const mockAccount: AccountProfile = {
  displayName: 'ころ子',
  handle: 'koroko_724',
  accent: 'violet',
  followerCount: 86,
  followingCount: 42,
  // プランの状態はbillingが所有する（`features/billing/plan-state`）。
  // ここで独自に持つと、テーマの解放判定と食い違う。
  isPaidPlan: isPaidPlan(CURRENT_PLAN),
};
