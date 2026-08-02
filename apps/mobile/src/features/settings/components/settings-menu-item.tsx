import { Pressable, StyleSheet, View } from 'react-native';

import { Badge, BadgeText, Card, Icon, Text, type IconName } from '@/components/ui';
import { Spacing } from '@/constants/theme';

export type SettingsMenuItemProps = {
  label: string;
  description: string;
  icon: IconName;
  /**
   * 押したときの行き先。**まだ画面が無い項目は渡さない。**
   * 渡されなかった項目は押せない見た目（「準備中」バッジ＋減光）になり、押しても何も起きない。
   */
  onPress?: () => void;
};

/**
 * 設定メニューの1行（PRD §19.1「設定: 着せ替え・アカウント・安全機能への入口」）。
 *
 * この画面に並ぶ項目のうち実装済みなのは着せ替えとプラン案内だけで、残りは行き先がまだ無い。
 * 押せそうに見せて何も起きない状態を避けるため、行き先の無い項目は明示的に押下不可にしている。
 */
export function SettingsMenuItem({ label, description, icon, onPress }: SettingsMenuItemProps) {
  const ready = onPress !== undefined;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !ready }}
      disabled={!ready}
      onPress={onPress}
      style={ready ? null : styles.notReady}
    >
      <Card padding="md" depth={3} style={styles.card}>
        <Icon name={icon} size={20} color={ready ? 'ink' : 'inkSubtle'} />

        <View style={styles.body}>
          <Text variant="heading" numberOfLines={1}>
            {label}
          </Text>
          <Text variant="caption" color="inkMuted">
            {description}
          </Text>
        </View>

        {ready ? (
          <Icon name="chevron.right" size={16} color="inkSubtle" />
        ) : (
          <Badge color="surfaceSunken">
            <BadgeText color="inkMuted">準備中</BadgeText>
          </Badge>
        )}
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  body: {
    flex: 1,
    gap: Spacing.xs,
  },
  notReady: {
    opacity: 0.55,
  },
});
