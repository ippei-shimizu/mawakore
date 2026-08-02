import { Stack } from 'expo-router';

// PRD §2-3 撮影フロー。撮る → （切り抜き失敗時のみ）手動トリミング、をモーダル内で完結させる。
export default function CaptureLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
