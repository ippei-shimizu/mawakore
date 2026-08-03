import { FlashList } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Badge } from '@/components/ui/badge';
import { Text } from '@/components/ui/text';
import { View } from '@/components/ui/view';
import { Colors, Spacing } from '@/constants/theme';
import { ShelfCard } from '@/features/shelf/components/shelf-card';
import { shelves } from '@/features/shelf/data';
import type { Shelf } from '@/features/shelf/types';

// PRD §4-5 棚・シリーズ・コンプ管理。issue #8: デザイン検証のためダミーデータで実装。
export function ShelfListScreen() {
  const router = useRouter();
  const completeCount = shelves.filter((shelf) => shelf.isComplete).length;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text weight="black" style={styles.title}>
          マイ棚
        </Text>
      </View>
      <View style={styles.filters}>
        <Badge
          label={`すべて ${shelves.length}`}
          backgroundColor={Colors.light.ink}
          textColor={Colors.light.surface}
        />
        <Badge label={`コンプ ${completeCount}`} backgroundColor={Colors.light.surface} />
        <Badge
          label={`未コンプ ${shelves.length - completeCount}`}
          backgroundColor={Colors.light.surface}
        />
      </View>
      <FlashList
        data={shelves}
        keyExtractor={(item: Shelf) => item.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }: { item: Shelf }) => (
          <ShelfCard
            shelf={item}
            onPress={() => router.push({ pathname: '/shelf/[id]', params: { id: item.id } })}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.one,
    alignItems: 'center',
  },
  title: {
    fontSize: 19,
  },
  filters: {
    flexDirection: 'row',
    gap: Spacing.two,
    paddingHorizontal: Spacing.three,
    paddingBottom: Spacing.three,
  },
  list: {
    paddingHorizontal: Spacing.three,
    paddingBottom: Spacing.four,
  },
  separator: {
    height: Spacing.three,
  },
});
