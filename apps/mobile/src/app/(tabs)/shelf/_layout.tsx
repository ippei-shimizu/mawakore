import { Stack } from 'expo-router';

// shelfタブ内でリスト→詳細のpush遷移とネイティブヘッダー（戻るボタン・タイトル）を出すためのStack。
// react-native-skills: navigation-native-navigators に準拠し、カスタムヘッダーは作らない。
export default function ShelfLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="[id]" options={{ headerBackTitle: '棚' }} />
    </Stack>
  );
}
