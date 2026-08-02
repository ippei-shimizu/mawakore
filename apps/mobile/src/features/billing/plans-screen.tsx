import { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, ButtonText, List, Screen, ScreenHeader, Text, goBack } from '@/components/ui';
import { Spacing } from '@/constants/theme';

import { PlanBenefitHeaderRow, PlanBenefitRow } from './components/plan-benefit-row';
import { PlanOption } from './components/plan-option';
import {
  BILLING_PLANS,
  DEFAULT_PLAN_ID,
  PLAN_BENEFITS,
  PRICE_ANCHOR_NOTE,
  type BillingPlanId,
} from './plans';

/** 押された操作。購入処理が未接続であることをその場で返すためだけに持つ。 */
type RequestedAction = 'purchase' | 'restore';

/**
 * プラン案内（PRD §11「マネタイズ実装」、§19.1「プラン」）。モーダルで提示される。
 *
 * ## このissue（#15）の範囲
 *
 * **UI（見た目と文言）の確立だけ。** RevenueCat SDKは未導入で、購入も復元も実行しない。
 * 押しても何も買われないことが画面上で分かるようにしてある
 * （`features/capture/components/camera-viewfinder.tsx` と同じ断り方）。
 *
 * ## 画面としての決定
 *
 * - 価格・月あたり換算・割引率は `plans.ts` だけに置く。文言中に数値を書かない
 * - 既定の選択は年額（MRD §9.4.2「デフォルト選択は年額に置く」）
 * - 価格アンカーは**カプセルトイ1回の単価**（MRD §9.4.1）。ただし商標のため
 *   「ガチャ」の語は使わない（PRD §0.1 / CLAUDE.md「表記上の制約」）
 * - 無料/有料の切り分けはPRD §11.2 の表をそのまま出す。コアループとSNS機能は
 *   無料と同じであることを隠さない（有料でしか使えないように見せない）
 */
export function PlansScreen() {
  const [selectedPlanId, setSelectedPlanId] = useState<BillingPlanId>(DEFAULT_PLAN_ID);
  const [requested, setRequested] = useState<RequestedAction | null>(null);

  const handlePurchase = useCallback(() => setRequested('purchase'), []);
  const handleRestore = useCallback(() => setRequested('restore'), []);

  return (
    <Screen edges={['bottom']}>
      <ScreenHeader title="プラン" onBack={goBack} />

      <List
        data={PLAN_BENEFITS}
        keyExtractor={(benefit) => benefit.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.hero}>
              {/* 「飾り放題」とは書かない。撮る・切り抜く・飾るは無料でも無制限で
                  （PRD §11.2「コアループとSNS機能は有料化しない」）、有料の価値は
                  棚の数・テーマ・広告のほうにある。同じ画面の切り分け表と矛盾させない。 */}
              <Text variant="display" align="center">
                カプセルトイ1回分で、棚もテーマも無制限に
              </Text>
              <Text variant="body" color="inkMuted" align="center">
                飾ること自体は、無料のままずっと無制限です
              </Text>
              <Text variant="caption" color="inkSubtle" align="center">
                {PRICE_ANCHOR_NOTE}
              </Text>
            </View>

            <View style={styles.plans}>
              {BILLING_PLANS.map((plan) => (
                <PlanOption
                  key={plan.id}
                  plan={plan}
                  selected={plan.id === selectedPlanId}
                  onSelect={() => setSelectedPlanId(plan.id)}
                />
              ))}
            </View>

            <Text variant="title">無料と有料のちがい</Text>
            <PlanBenefitHeaderRow />
          </View>
        }
        ListFooterComponent={
          <Text variant="caption" color="inkMuted" style={styles.footerNote}>
            撮る・切り抜く・飾るとSNS機能は、無料のままずっと制限しません。
          </Text>
        }
        renderItem={({ item }) => <PlanBenefitRow benefit={item} />}
      />

      <View style={styles.cta}>
        <Button variant="coral" size="lg" style={styles.ctaButton} onPress={handlePurchase}>
          <ButtonText>はじめる</ButtonText>
        </Button>

        {/* 購入復元はストアの必須導線（PRD §11「サブスク＋購入復元」）。 */}
        <Button variant="ghost" size="sm" onPress={handleRestore}>
          <ButtonText color="inkMuted">購入を復元</ButtonText>
        </Button>

        <Text variant="caption" color="inkSubtle" align="center">
          {noticeFor(requested)}
        </Text>
      </View>
    </Screen>
  );
}

/** 購入処理が未接続であることの断り。押す前から出しておき、押したら理由まで返す。 */
function noticeFor(requested: RequestedAction | null): string {
  if (requested === 'purchase') {
    return 'まだ購入できません。課金の接続（RevenueCat）は別issueで入ります。';
  }
  if (requested === 'restore') {
    return 'まだ復元できません。課金の接続（RevenueCat）は別issueで入ります。';
  }
  return '購入処理は未接続（見た目を確認するためのプレースホルダ）';
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    gap: Spacing.md,
  },
  header: {
    gap: Spacing.lg,
  },
  hero: {
    gap: Spacing.sm,
    paddingHorizontal: Spacing.sm,
  },
  plans: {
    gap: Spacing.md,
  },
  footerNote: {
    paddingTop: Spacing.md,
  },
  cta: {
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
    alignItems: 'center',
  },
  ctaButton: {
    alignSelf: 'stretch',
  },
});
