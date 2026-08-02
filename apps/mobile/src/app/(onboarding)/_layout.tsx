import { Stack } from 'expo-router';

// PRD §7 オンボーディング: ようこそ → カメラ許可 → 1個目を飾れた、の3画面を順に進む。
export default function OnboardingLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
