import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, ButtonText, Card, List, Screen, ScreenHeader, Text, goBack } from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { CURRENT_PLAN } from '@/features/billing/plan-state';

import { ThemeRow } from './components/theme-row';
import {
  DefaultThemeId,
  Themes,
  isThemeUnlocked,
  lockedThemeCount,
  type ThemeId,
} from './theme/themes';

/**
 * 着せ替えテーマ一覧（PRD §12）。
 *
 * **選んでも見た目は変わらない。** `src/components/ui/` の各コンポーネントは
 * デザイントークンを `StyleSheet.create` に読み込み時の静的値として焼き込んでいるため、
 * カラートークンを実行時に差し替えられない（`src/components/ui/README.md`
 * 「既知の制約: 着せ替えの実行時切り替えはまだできない」）。
 * この画面が持つのは**選択状態だけ**で、それも画面ローカル——端末への保存もサーバー連携も無い。
 * 実際の切り替えは `components/ui` 側をContext経由の解決に変えてから別issueで繋ぐ。
 *
 * ロック済みテーマを一覧から消さずロック状態で並べるのは PRD §12.3 の
 * 「存在自体は見せる／タップでプラン案内へ導線をつなぐ」に従ったもの。
 */
export function ThemesScreen() {
  const [selectedId, setSelectedId] = useState<ThemeId>(DefaultThemeId);
  const locked = lockedThemeCount(CURRENT_PLAN);

  return (
    <Screen edges={['top', 'bottom']}>
      <ScreenHeader title="着せ替え" onBack={goBack} />
      <List
        data={Themes}
        keyExtractor={(theme) => theme.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={<ThemesNotice />}
        ListFooterComponent={locked > 0 ? <UnlockNotice lockedCount={locked} /> : null}
        renderItem={({ item: theme }) => {
          const unlocked = isThemeUnlocked(theme, CURRENT_PLAN);

          return (
            <ThemeRow
              theme={theme}
              unlocked={unlocked}
              selected={theme.id === selectedId}
              onPress={() => {
                // ロック済みは選択させず、プラン案内へ送る（PRD §12.3）。
                if (!unlocked) {
                  router.push('/billing');
                  return;
                }
                setSelectedId(theme.id);
              }}
            />
          );
        }}
      />
    </Screen>
  );
}

/**
 * 一覧の先頭に置く但し書き。
 *
 * 前半は PRD §12.2（テーマは閲覧者の設定に従い、他人の画面には影響しない）の説明。
 * 後半は、選んでも見た目が変わらないという**いまの実装の限界**をそのまま伝えるもの。
 * 動いているように見せると、選んだのに変わらない不具合として受け取られる。
 */
function ThemesNotice() {
  return (
    <Card background="surface" depth={3} style={styles.notice}>
      <Text variant="heading">自分が見る画面だけが変わります</Text>
      <Text variant="caption" color="inkMuted">
        ほかの人の棚や投稿も、自分が選んだテーマで表示されます。自分のテーマが相手の画面に映ることはありません。
      </Text>
      <Text variant="caption" color="inkSubtle">
        いまは選ぶところまで。色を実際に切り替える仕組みはまだ入っていないため、選んでも見た目は変わりません。
      </Text>
    </Card>
  );
}

/** 無料プラン向けの導線（PRD §12.3「こんなに種類がある」と分かる状態にする）。 */
function UnlockNotice({ lockedCount }: { lockedCount: number }) {
  return (
    <Card background="surface" depth={3} style={styles.notice}>
      <View style={styles.noticeText}>
        <Text variant="heading">{`あと${lockedCount}つのテーマがあります`}</Text>
        <Text variant="caption" color="inkMuted">
          無料プランで使えるのは標準テーマだけです。有料プランにすると全部のテーマが使えるようになり、あとから増えるぶんも使えます。
        </Text>
      </View>
      <Button variant="yellow" size="sm" onPress={() => router.push('/billing')}>
        <ButtonText>プランを見る</ButtonText>
      </Button>
    </Card>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.md,
  },
  notice: {
    gap: Spacing.sm,
  },
  noticeText: {
    gap: Spacing.xs,
  },
});
