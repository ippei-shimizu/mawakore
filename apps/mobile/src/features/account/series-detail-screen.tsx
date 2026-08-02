import { useLocalSearchParams } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Badge,
  BadgeText,
  Button,
  ButtonText,
  CapsuleFigure,
  EmptyState,
  List,
  Screen,
  ScreenHeader,
  Text,
  goBack,
} from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { findMockSeries } from '@/features/shelf/mock-data';
import { missingCount, type CollectionItem, type Series } from '@/features/shelf/types';

import { SeriesProgressHeader } from './components/series-progress-header';

/** 未所持を含めた1マス。アイテムは名前を持たない（PRD §2.3）ので、マスに載るのは写真だけ。 */
type ItemCell =
  | { key: string; kind: 'owned'; item: CollectionItem }
  | { key: string; kind: 'missing' };

/** 1行あたりのマス数。カプセルが潰れず、8種前後が2行で収まる数。 */
const COLUMNS = 4;

/**
 * シリーズ詳細・コンプ管理（PRD §4, §19.1）。棚からpushで開く。
 *
 * コンプは**ユーザーの自己申告**（PRD §4）。公式のラインナップデータを使わないため
 * アプリ側が達成を判定することはできず、押して宣言してもらう以外に手段がない。
 * 「シークレット込みでコンプか」の線引きもユーザーに委ねられる（PRD §4.1）。
 *
 * データはモック（`features/shelf/mock-data.ts`）。Supabase RPC連携は別issue。
 */
export function SeriesDetailScreen() {
  const params = useLocalSearchParams<{ id?: string | string[] }>();
  const seriesId = Array.isArray(params.id) ? params.id[0] : params.id;
  const series = seriesId === undefined ? undefined : findMockSeries(seriesId);

  if (!series) {
    return (
      <Screen edges={['top', 'bottom']}>
        <ScreenHeader title="シリーズ" onBack={goBack} />
        <EmptyState
          title="このシリーズは見つかりませんでした"
          description="削除されたか、リンクが古いのかもしれません。棚から選び直してください。"
          action={
            <Button variant="coral" onPress={goBack}>
              <ButtonText>棚へ戻る</ButtonText>
            </Button>
          }
        />
      </Screen>
    );
  }

  return <SeriesDetail series={series} />;
}

/**
 * 見つかったシリーズの本体。
 *
 * 早期returnの前にフックを置けないため、コンプの記録状態を持つ側を分けている。
 */
function SeriesDetail({ series }: { series: Series }) {
  // 自己申告の記録先はまだ無い（Supabase連携は別issue）。この画面の中だけで保持する。
  const [isCompleted, setIsCompleted] = useState(series.isCompleted);

  const cells = useMemo(() => toCells(series), [series]);

  const handleComplete = useCallback(() => setIsCompleted(true), []);
  const handleUndo = useCallback(() => setIsCompleted(false), []);

  return (
    <Screen edges={['top', 'bottom']}>
      <ScreenHeader title={series.name} onBack={goBack} />

      <List
        data={cells}
        keyExtractor={(cell) => cell.key}
        numColumns={COLUMNS}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.content}
        ListHeaderComponent={<SeriesProgressHeader series={series} />}
        ListEmptyComponent={
          <EmptyState title="まだ1個もありません" description="このシリーズのものを撮ると、ここに並びます。" />
        }
        renderItem={({ item: cell }) => (
          <View style={styles.cell}>
            <CapsuleFigure
              color={cell.kind === 'owned' ? cell.item.color : series.accent}
              size={56}
              silhouette={cell.kind === 'missing'}
            />
          </View>
        )}
      />

      <View style={styles.footer}>
        {isCompleted ? (
          <View style={styles.completed}>
            <Badge color="green">
              <BadgeText>コンプ済み</BadgeText>
            </Badge>
            <Button variant="ghost" size="sm" onPress={handleUndo} style={styles.undo}>
              <ButtonText color="inkMuted">記録を取り消す</ButtonText>
            </Button>
          </View>
        ) : (
          <Button variant="coral" size="lg" onPress={handleComplete} style={styles.complete}>
            <ButtonText>コンプした！と記録する</ButtonText>
          </Button>
        )}
        <Text variant="caption" color="inkSubtle" align="center">
          コンプかどうかは自分で決められます。この記録はまだ保存されません（モックデータ）。
        </Text>
      </View>
    </Screen>
  );
}

/**
 * 所持ぶんのうしろに未所持の枠を足して1本の配列にする。
 *
 * 未所持は「全種類数 − 持っている数」ぶんの**無名のシルエット**（MRD §5.1）。
 * 全種類数が未入力なら `missingCount` が 0 を返すので枠は出ない。
 */
function toCells(series: Series): ItemCell[] {
  return [
    ...series.items.map<ItemCell>((item) => ({ key: item.id, kind: 'owned', item })),
    ...Array.from({ length: missingCount(series) }, (_, index): ItemCell => ({
      key: `missing-${index}`,
      kind: 'missing',
    })),
  ];
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    gap: Spacing.md,
  },
  row: {
    gap: Spacing.md,
  },
  cell: {
    flex: 1 / COLUMNS,
    alignItems: 'center',
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    gap: Spacing.sm,
  },
  complete: {
    alignSelf: 'center',
  },
  completed: {
    alignItems: 'center',
    gap: Spacing.xs,
  },
  undo: {
    alignSelf: 'center',
  },
});
