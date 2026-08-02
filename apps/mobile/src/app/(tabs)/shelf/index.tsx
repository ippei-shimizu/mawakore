import { StyleSheet, Text, View } from 'react-native';

// PRD §4-5 棚・シリーズ・コンプ管理。未実装。
export default function ShelfListScreen() {
  return (
    <View style={styles.container}>
      <Text>Shelf — TODO</Text>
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
