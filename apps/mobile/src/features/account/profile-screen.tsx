import { router } from 'expo-router';
import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { EmptyState, List, Screen, ScreenHeader, Text } from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { mockShelves, mockUnsortedItems } from '@/features/shelf/mock-data';

import { ProfileHeader } from './components/profile-header';
import { ProfileSummary } from './components/profile-summary';
import { PublicShelfRow } from './components/public-shelf-row';
import { mockAccount } from './mock-data';
import { collectionStats } from './types';

/**
 * マイページ（PRD §6.1, §19.1「統計と公開棚のショールーム」）。
 *
 * 一覧の本体を**公開棚**にしているのは、この画面が他の人から見られたときに
 * 何が見えるかと同じ並びになるため（PRD §6.1: プロフィールは公開棚のショールームを兼ねる）。
 * 統計は上下に添える。
 *
 * コレクション由来の数はすべて `features/shelf/mock-data` から計算している。
 * フォロー・鍵アカウント設定・他者のマイページ表示は別issueの範囲（PRD §19.3 未確定）。
 */
export function ProfileScreen() {
  const stats = useMemo(() => collectionStats(mockShelves, mockUnsortedItems), []);
  const publicShelves = useMemo(() => mockShelves.filter((shelf) => shelf.isPublic), []);

  return (
    <Screen>
      <ScreenHeader title="マイページ" />
      <List
        data={publicShelves}
        keyExtractor={(shelf) => shelf.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View style={styles.header}>
            <ProfileHeader account={mockAccount} stats={stats} />
            <Text variant="heading">公開している棚</Text>
            <Text variant="caption" color="inkSubtle">
              非公開の棚は自分だけに見えます。公開・非公開は棚ごとに切り替えられます。
            </Text>
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            title="公開している棚はまだありません"
            description="棚の設定で公開に切り替えると、ここがショールームになります。"
          />
        }
        renderItem={({ item: shelf }) => (
          // 他者の公開棚を見せる画面はまだ無い（PRD §19.3 未確定）ので、自分の棚タブへ送る。
          <PublicShelfRow shelf={shelf} onPress={() => router.push('/(tabs)/shelf')} />
        )}
        ListFooterComponent={
          <ProfileSummary
            stats={stats}
            isPaidPlan={mockAccount.isPaidPlan}
            onOpenSettings={() => router.push('/settings')}
            onOpenPlans={() => router.push('/billing')}
          />
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.md,
  },
  header: {
    gap: Spacing.xs,
    paddingBottom: Spacing.xs,
  },
});
