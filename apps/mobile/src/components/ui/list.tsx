import { FlatList, type FlatListProps } from 'react-native';

/**
 * 一覧の唯一の入り口。`ScrollView` + `.map()` を書かないこと
 * （react-native-skills: list-performance-virtualize）。
 *
 * FlashList / LegendList はまだ導入していないため、暫定で `FlatList` を包んでいる。
 * 差し替える際はこのファイルだけを直せば全画面に効く。
 */
export function List<ItemT>(props: FlatListProps<ItemT>) {
  return <FlatList<ItemT> showsVerticalScrollIndicator={false} {...props} />;
}
