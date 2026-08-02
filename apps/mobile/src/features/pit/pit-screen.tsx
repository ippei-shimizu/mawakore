import { router } from 'expo-router';
import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Badge,
  BadgeText,
  Button,
  ButtonIcon,
  ButtonText,
  EmptyState,
  Icon,
  Screen,
  ScreenHeader,
} from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { mockShelves, mockUnsortedItems } from '@/features/shelf/mock-data';

import { PitBin } from './components/pit-bin';
import { TiltHint } from './components/tilt-hint';
import { collectPitItems } from './items';

/**
 * 積み上げビュー（PRD §3 看板機能）。
 *
 * 「何もしなくても飾られる場所」（PRD §1.1）なので、分類の状態を問わず全アイテムが1つの山になる。
 * 静的レイアウトは issue #11。物理演算・ジャイロ連動・60fps最適化はPoC後の別issue（Design Doc §9）。
 *
 * データはモック（`features/shelf/mock-data.ts`）。Supabase RPC連携は別issue。
 */
export function PitScreen() {
  const items = useMemo(() => collectPitItems(mockShelves, mockUnsortedItems), []);

  if (items.length === 0) {
    return (
      <Screen>
        <ScreenHeader title="積み上げ" />
        <EmptyState
          title="まだ空っぽです"
          description="撮ったカプセルトイは、分類しなくてもここに積み上がります。"
          action={<CaptureButton />}
        />
      </Screen>
    );
  }

  return (
    <Screen>
      <ScreenHeader title="積み上げ" />

      <View style={styles.badges}>
        <Badge color="yellow">
          <BadgeText>カプセルトイ</BadgeText>
        </Badge>
        {/* 総数だけを出す。未分類が何個あるかは出さない（PRD §2.4「未分類バッジ等で急かさない」）。 */}
        <Badge color="green">
          <BadgeText>{`${items.length}個`}</BadgeText>
        </Badge>
      </View>

      <View style={styles.stage}>
        <PitBin items={items} />
      </View>

      <View style={styles.footer}>
        <TiltHint />
        <CaptureButton />
      </View>
    </Screen>
  );
}

/** PRD §2.1「とりあえず撮る」。棚を決めずに撮ると、未分類のままこの山に加わる（§2.4）。 */
function CaptureButton() {
  return (
    <Button variant="coral" onPress={() => router.push('/capture')} style={styles.capture}>
      <ButtonIcon>
        <Icon name="camera.fill" size={18} />
      </ButtonIcon>
      <ButtonText>とりあえず撮る</ButtonText>
    </Button>
  );
}

const styles = StyleSheet.create({
  badges: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  stage: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  footer: {
    gap: Spacing.md,
    padding: Spacing.lg,
  },
  capture: {
    alignSelf: 'center',
  },
});
