import { Redirect } from 'expo-router';

import { useOnboardingStore } from '@/features/onboarding/store';

// PRD §7 オンボーディング: 未完了なら看板機能の1サイクル体験へ、完了済みなら積み上げへ。
export default function EntryScreen() {
  const hasCompleted = useOnboardingStore((state) => state.hasCompleted);

  return <Redirect href={hasCompleted ? '/(tabs)/pit' : '/(onboarding)'} />;
}
