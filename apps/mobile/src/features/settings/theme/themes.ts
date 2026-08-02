/**
 * 着せ替えテーマのカタログ（PRD §12）。
 *
 * ラインナップは PRD §12.4 の表をそのまま写している（標準（すりガラス）／クリア／
 * パステル各色／木の棚／ショーケース／季節もの）。「パステル各色」は表の書きぶりどおり
 * 色ごとに1テーマとして展開した。初期リリースのテーマ数は PRD §12.6 で未確定のため、
 * ここは確定仕様ではなく「一覧とロックの見え方を確かめるための暫定カタログ」である。
 *
 * **ここに書いてあるのはテーマの目録だけで、テーマを実際に適用する仕組みは持たない。**
 * カラートークンの差し替え（PRD §12.5）は `src/components/ui/` が `StyleSheet.create` に
 * トークンを静的に焼き込んでいる限り実現できず、その解消は別issueになる
 * （`src/components/ui/README.md`「既知の制約: 着せ替えの実行時切り替えはまだできない」）。
 */

/**
 * テーマのプレビューに使う色。
 *
 * **アプリ内で唯一、`@/constants/theme` のトークン外の色を持つ場所。**
 * テーマは「どんな色になるか」そのものが商品であり、プレビューを現在のトークンで描くと
 * 全テーマが同じ色になってしまうため、ここだけは各テーマ固有の色を直接持たせている
 * （PRD §12.5「個別の画面に色をハードコードしない」の対象は画面側であり、テーマ定義自体は例外）。
 * 実行時のトークン差し替えを実装する際は、この3色がそのテーマのトークン一式に置き換わる。
 *
 * 3色は上から「地 → 面 → アクセント」の並び。彩度を抑えてあるのは PRD §12.5 の
 * 「写真と喧嘩しないこと」（テーマは背景として振る舞う）に従ったもの。
 */
export type ThemePreview = readonly [background: string, surface: string, accent: string];

/** 無料で使えるのは標準テーマだけ（PRD §12.3, §11.2）。 */
export type ThemePlan = 'free' | 'paid';

export type ThemeDefinition = {
  id: string;
  name: string;
  /** PRD §12.4 の「質感」列を、ユーザーに見せる文章として書き下したもの。 */
  description: string;
  plan: ThemePlan;
  /** 季節もの（PRD §12.4「期間限定・追加課金価値」）。一覧で期間限定であることを示す。 */
  limited?: boolean;
  preview: ThemePreview;
};

export const Themes = [
  {
    id: 'standard',
    name: '標準（すりガラス）',
    description: '乳白の半透明プラスチック。カプセルそのものの手ざわり。',
    plan: 'free',
    preview: ['#E7EAF2', '#F4F6FB', '#AFB7C7'],
  },
  {
    id: 'clear',
    name: 'クリア',
    description: '完全透明。光がよく通り、写真の輪郭が際立つ。',
    plan: 'paid',
    preview: ['#EFF6FA', '#FFFFFF', '#8FCBDE'],
  },
  {
    id: 'pastel-mint',
    name: 'パステル（ミント）',
    description: 'ミントの色ガラス。淡く沈んだ緑の面。',
    plan: 'paid',
    preview: ['#E3F3EC', '#F5FBF8', '#8FCBB1'],
  },
  {
    id: 'pastel-lavender',
    name: 'パステル（ラベンダー）',
    description: 'ラベンダーの色ガラス。青みのあるやわらかい面。',
    plan: 'paid',
    preview: ['#EBE7F5', '#F8F6FC', '#A99BD4'],
  },
  {
    id: 'pastel-pink',
    name: 'パステル（ピンク）',
    description: 'ピンクの色ガラス。ほんのり温度のある面。',
    plan: 'paid',
    preview: ['#F6E8EE', '#FCF6F8', '#D79CB4'],
  },
  {
    id: 'wood',
    name: '木の棚',
    description: 'ナチュラルな木目。実物のコレクションケースの質感。',
    plan: 'paid',
    preview: ['#E8DCC8', '#F5EDDF', '#A97F4E'],
  },
  {
    id: 'showcase',
    name: 'ショーケース',
    description: '暗い地にスポットライト。ミュージアムの見せ方。',
    plan: 'paid',
    preview: ['#232733', '#333949', '#C9A24B'],
  },
  {
    id: 'halloween',
    name: 'ハロウィン',
    description: '夜の色に橙をひとつまみ。季節のあいだだけの棚。',
    plan: 'paid',
    limited: true,
    preview: ['#2B2436', '#3D3350', '#D9762F'],
  },
] as const satisfies readonly ThemeDefinition[];

export type ThemeId = (typeof Themes)[number]['id'];

/** 未選択の状態が存在しないよう、初期値は無料で使える標準テーマ（PRD §12.3）。 */
export const DefaultThemeId: ThemeId = 'standard';

/**
 * いま利用中のプラン。RevenueCatとの連携（PRD §11）は別issueのため、
 * **まだどこにも接続していない固定値**。無料プランでの見え方を確かめるために `free` を置いている。
 */
export const CurrentPlan: ThemePlan = 'free';

/**
 * そのテーマを選べるか。無料プランは標準テーマのみで変更不可、有料は全テーマ解放（PRD §12.3）。
 * 解放されていないテーマも一覧からは消さず、ロック状態で見せる（同節「存在自体は見せる」）。
 */
export function isThemeUnlocked(theme: ThemeDefinition, plan: ThemePlan): boolean {
  return theme.plan === 'free' || plan === 'paid';
}

/** ロックされているテーマの数。プラン案内の文言に使う。 */
export function lockedThemeCount(plan: ThemePlan): number {
  return Themes.filter((theme) => !isThemeUnlocked(theme, plan)).length;
}
