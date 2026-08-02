import { StyleSheet, View } from 'react-native';

import { BorderWidth, Colors } from '@/constants/theme';

/** 区切り線。太い黒線で面を割る。 */
export function Divider() {
  return <View style={styles.root} />;
}

const styles = StyleSheet.create({
  root: {
    height: BorderWidth.thin,
    backgroundColor: Colors.ink,
    opacity: 0.15,
  },
});
