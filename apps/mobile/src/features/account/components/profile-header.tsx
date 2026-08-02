import { StyleSheet, View } from 'react-native';

import { Avatar, Text, type TextProps } from '@/components/ui';
import { Spacing } from '@/constants/theme';

import type { AccountProfile, CollectionStats } from '../types';

export type ProfileHeaderProps = {
  account: AccountProfile;
  stats: CollectionStats;
};

/**
 * マイページの見出し（PRD §6.1）。アイコン・表示名・ハンドルと、一目で見る3つの数。
 *
 * 3つに絞っているのは、ここが「自分がどれだけ持っているか」を確かめる場所であって
 * 数字を読み込む場所ではないため。細かい内訳は下の統計カードに送る。
 */
export function ProfileHeader({ account, stats }: ProfileHeaderProps) {
  return (
    <View style={styles.root}>
      <Avatar name={account.displayName} color={account.accent} size={72} />
      <Text variant="title">{account.displayName}</Text>
      <Text variant="caption" color="inkSubtle">{`@${account.handle}`}</Text>

      <View style={styles.stats}>
        <Stat>
          <StatValue>{`${stats.itemCount}`}</StatValue>
          <StatLabel>積み上げ</StatLabel>
        </Stat>
        <Stat>
          <StatValue>{`${stats.shelfCount}`}</StatValue>
          <StatLabel>棚</StatLabel>
        </Stat>
        <Stat>
          <StatValue>{`${account.followerCount}`}</StatValue>
          <StatLabel>フォロワー</StatLabel>
        </Stat>
      </View>
    </View>
  );
}

/**
 * 数字とラベルの組。
 *
 * `components/ui` に上げていないのは、いまのところマイページでしか使わないため
 * （AGENTS.md「コロケーションの原則」: 2箇所から必要とされて初めて昇格させる）。
 * 文字列はpropではなく子として渡す形にしてある（design-system-compound-components）。
 */
function Stat({ children }: { children: React.ReactNode }) {
  return <View style={styles.stat}>{children}</View>;
}

function StatValue(props: Omit<TextProps, 'variant'>) {
  return <Text variant="title" align="center" {...props} />;
}

function StatLabel(props: Omit<TextProps, 'variant' | 'color'>) {
  return <Text variant="caption" color="inkMuted" align="center" {...props} />;
}

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    gap: Spacing.xs,
    paddingBottom: Spacing.lg,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.xl,
    paddingTop: Spacing.md,
  },
  stat: {
    alignItems: 'center',
    gap: Spacing.xs,
    minWidth: 64,
  },
});
