import { router } from 'expo-router';
import { StyleSheet } from 'react-native';

import { List, Screen, ScreenHeader, Text, goBack, type IconName } from '@/components/ui';
import { Spacing } from '@/constants/theme';

import { SettingsMenuItem } from './components/settings-menu-item';

/**
 * 設定（PRD §19.1「着せ替え・アカウント・安全機能への入口」）。
 *
 * 並べる項目は PRD §12（着せ替え）・§11（プラン）・§6.1（アカウント・鍵アカウント）・
 * §6.7（通報・ブロック・利用規約・プライバシーポリシー）から採っている。
 * このうち画面があるのは着せ替えとプラン案内だけで、残りは行き先が無いため押せなくしてある。
 */
export function SettingsScreen() {
  return (
    <Screen edges={['top', 'bottom']}>
      <ScreenHeader title="設定" onBack={goBack} />
      <List
        data={SettingsRows}
        keyExtractor={(row) => row.key}
        contentContainerStyle={styles.content}
        ListFooterComponent={
          <Text variant="caption" color="inkSubtle" align="center">
            「準備中」の項目はまだ開けません。順に作っていきます。
          </Text>
        }
        renderItem={({ item: row }) =>
          row.kind === 'section' ? (
            <Text variant="label" color="inkMuted" style={styles.section}>
              {row.label}
            </Text>
          ) : (
            <SettingsMenuItem
              label={row.label}
              description={row.description}
              icon={row.icon}
              onPress={row.onPress}
            />
          )
        }
      />
    </Screen>
  );
}

type SettingsRow =
  | { kind: 'section'; key: string; label: string }
  | {
      kind: 'item';
      key: string;
      label: string;
      description: string;
      icon: IconName;
      /** 行き先が無い項目は渡さない。`SettingsMenuItem` 側で押せない扱いになる。 */
      onPress?: () => void;
    };

/**
 * 見出しと項目を1本の配列に均して仮想化できる形にする
 * （react-native-skills: list-performance-virtualize。`ShelfScreen` と同じやり方）。
 *
 * exportしているのは、PRDの求める項目が揃っているかをテストから確かめるため。
 * 一覧は仮想化されており画面外の行は描画されないので、描画結果だけでは全項目を検査できない。
 */
export const SettingsRows: readonly SettingsRow[] = [
  { kind: 'section', key: 'section-look', label: '見た目' },
  {
    kind: 'item',
    key: 'themes',
    label: '着せ替え',
    description: 'テーマを選ぶ',
    icon: 'paintpalette.fill',
    onPress: () => router.push('/settings/themes'),
  },
  {
    kind: 'item',
    key: 'billing',
    label: 'プラン',
    description: '月額・年額の案内',
    icon: 'crown.fill',
    onPress: () => router.push('/billing'),
  },

  { kind: 'section', key: 'section-account', label: 'アカウント' },
  {
    kind: 'item',
    // PRD §6.1: 初回は未登録で1個飾れる。登録は後回しにできるので、その入口をここに置く。
    key: 'account',
    label: '登録・ログイン',
    description: 'アカウントを作る',
    icon: 'person.crop.circle.fill',
  },
  {
    // PRD §6.1: アカウントの鍵設定は棚の公開設定より常に優先される。設定の在り処はここ。
    kind: 'item',
    key: 'private-account',
    label: '鍵アカウント',
    description: '承認したフォロワーだけに見せる',
    icon: 'lock.fill',
  },

  { kind: 'section', key: 'section-safety', label: '安全' },
  {
    // PRD §6.7: 通報・ブロックはUGCアプリの審査要件で削減不可。入口だけ先に置いておく。
    kind: 'item',
    key: 'blocked',
    label: 'ブロックした人',
    description: '解除もここから',
    icon: 'person.slash.fill',
  },
  {
    kind: 'item',
    key: 'report',
    label: '通報について',
    description: '通報の受け付けと対応',
    icon: 'exclamationmark.bubble.fill',
  },

  { kind: 'section', key: 'section-legal', label: '規約' },
  {
    kind: 'item',
    key: 'terms',
    label: '利用規約',
    description: 'アプリを使うときの決まり',
    icon: 'doc.text.fill',
  },
  {
    kind: 'item',
    key: 'privacy',
    label: 'プライバシーポリシー',
    description: 'あつかう情報について',
    icon: 'hand.raised.fill',
  },
];

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.sm,
  },
  section: {
    marginTop: Spacing.md,
  },
});
