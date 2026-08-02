import {
  BILLING_PLANS,
  DEFAULT_PLAN_ID,
  PLAN_BENEFITS,
  PLAN_PRICES_YEN,
  PRICE_ANCHOR_NOTE,
  YEARLY_DISCOUNT_PERCENT,
  YEARLY_MONTHLY_EQUIVALENT_YEN,
  YEARLY_SAVING_YEN,
  formatYen,
} from './plans';

describe('価格（PRD §11）', () => {
  it('月額¥300・年額¥2,900', () => {
    expect(PLAN_PRICES_YEN.monthly).toBe(300);
    expect(PLAN_PRICES_YEN.yearly).toBe(2900);
  });

  it('月あたり換算は年額の12分の1（¥242）', () => {
    expect(YEARLY_MONTHLY_EQUIVALENT_YEN).toBe(242);
    expect(YEARLY_MONTHLY_EQUIVALENT_YEN).toBe(Math.round(PLAN_PRICES_YEN.yearly / 12));
  });

  it('年額は月額12ヶ月ぶんより¥700安い', () => {
    expect(YEARLY_SAVING_YEN).toBe(700);
    expect(YEARLY_SAVING_YEN).toBe(PLAN_PRICES_YEN.monthly * 12 - PLAN_PRICES_YEN.yearly);
  });

  it('割引率は19%。実際の割引率（約19.4%）を上回らない', () => {
    expect(YEARLY_DISCOUNT_PERCENT).toBe(19);
    expect(YEARLY_DISCOUNT_PERCENT).toBeLessThanOrEqual(
      (YEARLY_SAVING_YEN / (PLAN_PRICES_YEN.monthly * 12)) * 100,
    );
  });

  it('価格アンカーの単価帯もこのファイルの定数から作る（MRD §9.4.1）', () => {
    expect(PRICE_ANCHOR_NOTE).toContain('カプセルトイは1回¥300〜¥500');
  });

  it('4桁以上は3桁区切りで表示する', () => {
    expect(formatYen(300)).toBe('¥300');
    expect(formatYen(2900)).toBe('¥2,900');
    expect(formatYen(12345)).toBe('¥12,345');
  });
});

describe('プランの並び（MRD §9.4.2）', () => {
  it('年額が先頭で、既定の選択も年額', () => {
    expect(BILLING_PLANS[0]?.id).toBe('yearly');
    expect(DEFAULT_PLAN_ID).toBe('yearly');
  });

  it('各プランの表記が価格の定義から作られている', () => {
    const yearly = BILLING_PLANS.find((plan) => plan.id === 'yearly');
    const monthly = BILLING_PLANS.find((plan) => plan.id === 'monthly');

    expect(yearly?.priceLabel).toBe('¥2,900／年');
    expect(yearly?.noteLabel).toBe('月あたり¥242・年間¥700おトク');
    expect(yearly?.badgeLabel).toBe('19%オフ');
    expect(monthly?.priceLabel).toBe('¥300／月');
    expect(monthly?.badgeLabel).toBeNull();
  });
});

describe('無料/有料の切り分け（PRD §11.2）', () => {
  it('棚の作成は無料2つまで、有料で無制限', () => {
    const shelf = PLAN_BENEFITS.find((benefit) => benefit.id === 'shelf');

    expect(shelf?.free).toBe('2つまで');
    expect(shelf?.paid).toBe('無制限');
  });

  it('コアループとSNS機能は無料と有料で差をつけない', () => {
    const keptFree = PLAN_BENEFITS.filter((benefit) => benefit.keptFree).map((benefit) => benefit.id);

    expect(keptFree).toEqual(['core', 'social']);
    for (const benefit of PLAN_BENEFITS.filter((item) => item.keptFree)) {
      expect(benefit.free).toBe(benefit.paid);
    }
  });

  it('差をつける項目は無料と有料の値が必ず違う', () => {
    for (const benefit of PLAN_BENEFITS.filter((item) => !item.keptFree)) {
      expect(benefit.free).not.toBe(benefit.paid);
    }
  });

  it('商標にあたる語をUI文言に含めない（PRD §0.1）', () => {
    const texts = [
      PRICE_ANCHOR_NOTE,
      ...BILLING_PLANS.flatMap((plan) => [plan.name, plan.priceLabel, plan.noteLabel, plan.badgeLabel ?? '']),
      ...PLAN_BENEFITS.flatMap((benefit) => [benefit.label, benefit.free, benefit.paid]),
    ];

    for (const text of texts) {
      expect(text).not.toMatch(/ガチャ|ガシャ|GACHA/i);
    }
  });
});
