import { create } from 'zustand';

type OnboardingState = {
  /** オンボーディングを1周したか（PRD §7: 初回セッション内に1アイテム以上を飾らせる）。 */
  hasCompleted: boolean;
  complete: () => void;
  reset: () => void;
};

/**
 * オンボーディング済みかどうか。
 *
 * いまは端末に永続化していないため、アプリを起動し直すたびに初回状態に戻る。
 * 永続化（AsyncStorage / MMKV）とアカウント連携は Supabase 対応と合わせて別issueで入れる。
 */
export const useOnboardingStore = create<OnboardingState>((set) => ({
  hasCompleted: false,
  complete: () => set({ hasCompleted: true }),
  reset: () => set({ hasCompleted: false }),
}));
