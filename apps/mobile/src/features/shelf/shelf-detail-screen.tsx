import { Image } from 'expo-image';
import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Badge } from '@/components/ui/badge';
import { Button, ButtonText } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { View } from '@/components/ui/view';
import { Colors, Spacing } from '@/constants/theme';
import { getShelfById } from '@/features/shelf/data';

const woodShelfImage = require('@/assets/images/wood-shelf.png');

// PRD §4-5, §6.4（棚公開の告知投稿）。issue #8: デザイン検証のためダミーデータで実装。
export function ShelfDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const shelf = getShelfById(id);

  if (!shelf) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>棚が見つかりませんでした</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Stack.Screen options={{ title: shelf.name }} />
      <View style={styles.statusRow}>
        <Badge
          label={shelf.isComplete ? `${shelf.progressLabel} コンプ！` : shelf.progressLabel}
          backgroundColor={shelf.isComplete ? Colors.light.accentGreen : Colors.light.surface}
        />
        <Badge label="公開中" backgroundColor={Colors.light.surface} />
      </View>
      <Card offset="lg" radius="large" style={styles.display}>
        <View style={styles.itemRow}>
          {shelf.items.map((item) => (
            <View key={item.id} style={[styles.itemChip, { backgroundColor: item.color }]}>
              <Text style={styles.itemEmoji}>{item.emoji}</Text>
            </View>
          ))}
        </View>
        <Image source={woodShelfImage} style={styles.woodShelf} contentFit="cover" />
      </Card>
      <View style={styles.ctaRow}>
        <Button backgroundColor={Colors.light.accentOrange}>
          <ButtonText>タイムラインで知らせる</ButtonText>
        </Button>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
    paddingHorizontal: Spacing.three,
  },
  statusRow: {
    flexDirection: 'row',
    gap: Spacing.two,
    paddingVertical: Spacing.three,
  },
  display: {
    flex: 1,
    padding: Spacing.four,
    justifyContent: 'flex-end',
    gap: Spacing.three,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: -14,
    zIndex: 1,
  },
  itemChip: {
    width: 48,
    height: 48,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: Colors.light.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemEmoji: {
    // shelf-card.tsxと同じ理由でfontFamilyを明示的に打ち消す（絵文字がトーフ表示になるのを防ぐ）。
    fontFamily: undefined,
    fontSize: 24,
  },
  woodShelf: {
    width: '100%',
    height: 30,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: Colors.light.ink,
  },
  ctaRow: {
    alignItems: 'center',
    paddingVertical: Spacing.three,
  },
});
