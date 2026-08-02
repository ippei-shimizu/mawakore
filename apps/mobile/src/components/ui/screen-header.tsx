import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Spacing } from '@/constants/theme';

import { Icon } from './icon';
import { Text } from './text';

export type ScreenHeaderProps = {
  title: string;
  /** 戻るボタンを出す。既定は出さない（タブ直下の画面向け）。 */
  onBack?: () => void;
  /** 右端に置く操作。アイコンボタン等。 */
  trailing?: React.ReactNode;
};

/** 画面上部の見出し。ネイティブヘッダは使わず、世界観を統一するため自前で描く。 */
export function ScreenHeader({ title, onBack, trailing }: ScreenHeaderProps) {
  return (
    <View style={styles.root}>
      <View style={styles.side}>
        {onBack ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="戻る"
            onPress={onBack}
            hitSlop={Spacing.md}
            style={styles.back}
          >
            <Icon name="chevron.left" size={22} />
          </Pressable>
        ) : null}
      </View>
      <Text variant="title" numberOfLines={1} style={styles.title}>
        {title}
      </Text>
      <View style={[styles.side, styles.trailing]}>{trailing}</View>
    </View>
  );
}

/** ヘッダの戻るボタン用の既定ハンドラ。戻れない場合はタブのトップへ逃がす。 */
export function goBack() {
  if (router.canGoBack()) {
    router.back();
    return;
  }
  router.replace('/(tabs)/pit');
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.md,
    gap: Spacing.sm,
  },
  side: {
    minWidth: 40,
    justifyContent: 'center',
  },
  trailing: {
    alignItems: 'flex-end',
  },
  back: {
    alignSelf: 'flex-start',
  },
  title: {
    flex: 1,
    textAlign: 'center',
  },
});
