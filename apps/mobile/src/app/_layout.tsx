import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Colors } from '@/constants/theme';

/**
 * ルートのスタック。ヘッダは全画面で自前の `ScreenHeader` を使うため出さない。
 * 画面構成の全体像は `docs/mawakore-prd.md` §19「画面一覧とナビゲーション構造」を参照。
 */
export default function RootLayout() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: Colors.background },
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="(onboarding)" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="series/[id]" />
          <Stack.Screen name="post/[id]" />
          <Stack.Screen name="settings/index" />
          <Stack.Screen name="settings/themes" />
          {/* 撮影・投稿作成・課金案内は流れを断ち切らないようモーダルで重ねる。 */}
          <Stack.Screen name="capture" options={{ presentation: 'modal' }} />
          <Stack.Screen name="post/new" options={{ presentation: 'modal' }} />
          <Stack.Screen name="shelf-settings" options={{ presentation: 'modal' }} />
          <Stack.Screen name="billing" options={{ presentation: 'modal' }} />
        </Stack>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
