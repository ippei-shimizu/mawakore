import { StyleSheet, Text, View } from 'react-native';

// PRD §7 オンボーディング: 初回セッション内に1アイテム以上を飾らせる導線。未実装。
export default function OnboardingScreen() {
  return (
    <View style={styles.container}>
      <Text>Onboarding — TODO</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
