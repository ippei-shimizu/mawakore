import { StyleSheet, Text, View } from 'react-native';

// PRD §3 看板機能: 積み上げビュー（物理演算＋ジャイロ連動、60fps必須）。未実装。
export default function PitScreen() {
  return (
    <View style={styles.container}>
      <Text>Pit — TODO</Text>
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
