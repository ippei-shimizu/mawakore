import { Stack } from 'expo-router';

// PRD §4-5 棚タブ。シリーズ詳細はタブを隠したいためルートスタック側（/series/[id]）に置く。
export default function ShelfLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
