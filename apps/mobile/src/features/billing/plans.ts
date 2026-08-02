/**
 * サブスクのプランと、無料/有料の切り分け（PRD §11「マネタイズ実装」）。
 *
 * **価格の定義はこのファイルだけに置く。** 月あたり換算・割引率・年間の差額はすべて
 * ここから計算して導く。画面側に数値を書くと、値上げ・値下げのたびに文言と数字が
 * 食い違う（MRD §9.4.2 は「下げる方向の余地を残す」運用としており、変更は起こる前提）。
 *
 * 年額はPRD §11 の ¥2,900 を採る。MRD §9.4.2 には ¥2,800（案）とあるが、
 * より新しく確定した仕様であるPRDが正。
 */

/** プランの識別子。RevenueCatの商品IDとは別物で、UI上の選択状態にだけ使う。 */
export type BillingPlanId = 'yearly' | 'monthly';

/** 税込の表示価格（円）。PRD §11。 */
export const PLAN_PRICES_YEN = {
  monthly: 300,
  yearly: 2900,
} as const;

const MONTHS_PER_YEAR = 12;

/** 年額を月割りした実質月額。円未満は四捨五入。 */
export const YEARLY_MONTHLY_EQUIVALENT_YEN = Math.round(PLAN_PRICES_YEN.yearly / MONTHS_PER_YEAR);

/** 月額を12ヶ月払い続けた場合との差額。 */
export const YEARLY_SAVING_YEN = PLAN_PRICES_YEN.monthly * MONTHS_PER_YEAR - PLAN_PRICES_YEN.yearly;

/**
 * 年額の割引率（%）。**切り上げず切り捨てる。** 表示上の割引率が実際より大きいと
 * 優良誤認になるため、丸めは常に控えめな側へ倒す。
 */
export const YEARLY_DISCOUNT_PERCENT = Math.floor(
  (YEARLY_SAVING_YEN / (PLAN_PRICES_YEN.monthly * MONTHS_PER_YEAR)) * 100,
);

/**
 * 円表記。`Intl`（`toLocaleString`）を使うとHermesとテスト環境で桁区切りの有無が
 * ぶれるため、3桁区切りは自前で入れる。
 */
export function formatYen(amount: number): string {
  return `¥${Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
}

/**
 * 価格アンカーに使うカプセルトイ実物の単価帯（MRD §9.4.1「カプセルトイ1回＝300〜500円」）。
 * プランの価格とは由来が別（下限がたまたま月額と同額なだけ）なので、独立した定数として持つ。
 */
export const CAPSULE_TOY_PRICE_RANGE_YEN = { min: 300, max: 500 } as const;

/**
 * 価格アンカーの補足文。「ガチャ」は商標のため使わず「カプセルトイ」に言い換える
 * （PRD §0.1 / CLAUDE.md「表記上の制約」）。
 */
export const PRICE_ANCHOR_NOTE = `カプセルトイは1回${formatYen(CAPSULE_TOY_PRICE_RANGE_YEN.min)}〜${formatYen(
  CAPSULE_TOY_PRICE_RANGE_YEN.max,
)}。ひと月ぶんは、その1回とほぼ同じです。`;

export type BillingPlan = {
  id: BillingPlanId;
  name: string;
  /** 「¥2,900／年」のような主表記。 */
  priceLabel: string;
  /** 主表記の下に添える補足。年額は月あたり換算と差額を出す。 */
  noteLabel: string;
  /** 「19%オフ」のような強調。無ければ `null`。 */
  badgeLabel: string | null;
};

/**
 * 年額を先頭に置く。MRD §9.4.2「年額の見せ方：月額と並べて割引率を明示し、
 * デフォルト選択は年額に置く」に従う。
 */
export const BILLING_PLANS: readonly BillingPlan[] = [
  {
    id: 'yearly',
    name: '年額プラン',
    priceLabel: `${formatYen(PLAN_PRICES_YEN.yearly)}／年`,
    noteLabel: `月あたり${formatYen(YEARLY_MONTHLY_EQUIVALENT_YEN)}・年間${formatYen(YEARLY_SAVING_YEN)}おトク`,
    badgeLabel: `${YEARLY_DISCOUNT_PERCENT}%オフ`,
  },
  {
    id: 'monthly',
    name: '月額プラン',
    priceLabel: `${formatYen(PLAN_PRICES_YEN.monthly)}／月`,
    noteLabel: 'いつでも解約できます',
    badgeLabel: null,
  },
];

/** 既定の選択（MRD §9.4.2）。 */
export const DEFAULT_PLAN_ID: BillingPlanId = 'yearly';

export type PlanBenefit = {
  id: string;
  label: string;
  free: string;
  paid: string;
  /**
   * 無料と有料で差をつけない項目。PRD §11.2 の原則
   * 「コアループ（撮る→切り抜く→飾る）とSNS機能は有料化しない」に該当するものを立てる。
   * 画面上でも「無料のまま」と明示し、有料でしか使えないように見せない。
   */
  keptFree: boolean;
};

/** PRD §11.2 の切り分け表をそのまま持つ。行の増減はPRDの改訂に追従させる。 */
export const PLAN_BENEFITS: readonly PlanBenefit[] = [
  { id: 'core', label: '撮る・切り抜く・飾る', free: '無制限', paid: '無制限', keptFree: true },
  // 無料の上限2つはPRD §5「作成数（無料）: 2つまで」。
  { id: 'shelf', label: '棚の作成', free: '2つまで', paid: '無制限', keptFree: false },
  { id: 'theme', label: '着せ替えテーマ', free: '標準のみ', paid: '全テーマ解放', keptFree: false },
  { id: 'ads', label: '広告', free: 'あり', paid: '非表示', keptFree: false },
  { id: 'stats', label: '詳細統計', free: '簡易のみ', paid: 'フル', keptFree: false },
  { id: 'social', label: 'SNS機能', free: 'すべて可', paid: 'すべて可', keptFree: true },
];
