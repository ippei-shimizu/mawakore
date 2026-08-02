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
  // 無料プランの見え方（PRD §11.2「詳細統計｜簡易のみ」）を既定にする。
  isPaidPlan: false,
};
