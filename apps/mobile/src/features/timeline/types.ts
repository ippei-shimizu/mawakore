import type { IconName } from '@/components/ui';
import type { AccentColor } from '@/constants/theme';
import type { CollectionItem, Series } from '@/features/shelf/types';

/**
 * タイムラインのドメイン型（PRD §6.2「タイムライン」〜§6.6「コメント」）。
 *
 * Supabase未構築のため、いまはモックデータ（`mock-data.ts`）の形をそのまま表している。
 * RPC接続時は `packages/shared` の生成型から組み立て直す（AGENTS.md「機能をまたぐ共有コードの置き場所」）。
 *
 * 棚のアイテム型（`features/shelf/types`）は引用のためだけに読んでいる。
 * いいね・リアクション・コメントは棚には存在せず、タイムライン投稿に閉じた概念（PRD §6.5）なので
 * ここから外へ出さない。
 */

/**
 * タイムラインのタブ（PRD §6.2）。3つともMVP対象。
 *
 * 「おすすめ（推薦アルゴリズム）」はPhase 2なので作らない。
 * `search` は**タグ検索**であって全文検索ではない——シリーズ・テーマで探す導線であり、
 * フォロワーゼロのユーザーが発見されうる経路そのもの。
 */
export type TimelineTab = 'following' | 'latest' | 'search';

export const TIMELINE_TABS = ['following', 'latest', 'search'] as const satisfies readonly TimelineTab[];

export function timelineTabLabel(tab: TimelineTab): string {
  switch (tab) {
    case 'following':
      return 'フォロー中';
    case 'latest':
      return '新着';
    case 'search':
      return 'さがす';
  }
}

/**
 * リアクションスタンプの種類（PRD §6.5 の表そのまま）。
 *
 * 汎用絵文字ではなくガチャ活の語彙であることが要件で、特に「かぶった」は
 * ぬいぐるみSNSには存在しない、このプロダクト固有の感情にあたる。
 * **語彙は商標の制約（PRD §0.1）の対象外**なのでそのまま使う。
 */
export type ReactionKind = 'kamihiki' | 'deta' | 'kabutta' | 'compome' | 'urayama' | 'numa' | 'kawaii';

/** 表示順はPRD §6.5の表の並び。増減は「最終的な個数（5個前後）」の未確定事項が決まってから。 */
export const REACTION_KINDS = [
  'kamihiki',
  'deta',
  'kabutta',
  'compome',
  'urayama',
  'numa',
  'kawaii',
] as const satisfies readonly ReactionKind[];

type ReactionDefinition = { label: string; color: AccentColor };

/** 色は語感で割り当てている（祝いは緑、羨望は紫など）。表現形式そのものはPRD §6.5で未確定。 */
export const REACTIONS = {
  kamihiki: { label: '神引き', color: 'yellow' },
  deta: { label: '出た！', color: 'coral' },
  kabutta: { label: 'かぶった', color: 'blue' },
  compome: { label: 'コンプおめ', color: 'green' },
  urayama: { label: 'うらやま', color: 'violet' },
  numa: { label: '沼', color: 'pink' },
  kawaii: { label: 'かわいい', color: 'coral' },
} as const satisfies Record<ReactionKind, ReactionDefinition>;

/** 押されていない種類はキーごと存在しない。読み出しは必ず `reactionEntries` を通す。 */
export type ReactionCounts = Readonly<Partial<Record<ReactionKind, number>>>;

export type ReactionEntry = ReactionDefinition & { kind: ReactionKind; count: number };

/**
 * 全種類ぶんのエントリをPRDの並び順で返す。押されていない種類は `count: 0` になる。
 *
 * 未定義と0を呼び出し側で区別させないのは、`&&` による条件描画で0が漏れる事故を防ぐため
 * （react-native-skills: rendering-no-falsy-and）。
 */
export function reactionEntries(counts: ReactionCounts): ReactionEntry[] {
  return REACTION_KINDS.map((kind) => ({
    kind,
    ...REACTIONS[kind],
    count: counts[kind] ?? 0,
  }));
}

/** 実際に押された種類だけ。一覧の投稿カードは場所が限られるのでこちらを使う。 */
export function reactedEntries(counts: ReactionCounts): ReactionEntry[] {
  return reactionEntries(counts).filter((entry) => entry.count > 0);
}

/** スタンプの総数。新着タブの並びで「リアクション数考慮」に使う想定（PRD §6.2）。 */
export function totalReactionCount(counts: ReactionCounts): number {
  return reactionEntries(counts).reduce((total, entry) => total + entry.count, 0);
}

/** 自分が押した1件を足し引きする。押し直しで取り消せるようにしておく。 */
export function toggleReaction(counts: ReactionCounts, kind: ReactionKind, reacted: boolean): ReactionCounts {
  const current = counts[kind] ?? 0;
  return { ...counts, [kind]: Math.max(0, reacted ? current + 1 : current - 1) };
}

/**
 * 投稿の公開範囲（PRD §6.3）。
 *
 * **アカウントの鍵設定が常に優先される**（PRD §6.1「公開範囲の優先ルール ★事故防止のため厳守」）。
 * ここで選べるのは投稿単位の上限であって、鍵アカウントなら `public` を選んでも
 * 実際に見えるのは承認したフォロワーだけになる。その判定はSupabaseのRPC側に置く。
 */
export type PostVisibility = 'public' | 'followers' | 'private';

export const POST_VISIBILITIES = ['public', 'followers', 'private'] as const satisfies readonly PostVisibility[];

/**
 * 既定の公開範囲。PRD §6.3「既定値を継承。変えたい時だけ触る」。
 * 本来はアカウント設定から継承する値で、いまはモックとしてここに置いている。
 */
export const DEFAULT_POST_VISIBILITY: PostVisibility = 'followers';

export function visibilityLabel(visibility: PostVisibility): string {
  switch (visibility) {
    case 'public':
      return 'だれでも';
    case 'followers':
      return 'フォロワーだけ';
    case 'private':
      return '自分だけ';
  }
}

export function visibilityIcon(visibility: PostVisibility): IconName {
  switch (visibility) {
    case 'public':
      return 'globe';
    case 'followers':
      return 'person.2.fill';
    case 'private':
      return 'lock.fill';
  }
}

export type PostAuthor = {
  id: string;
  /** 架空の表示名。実在のアカウント名は使わない。 */
  name: string;
  accent: AccentColor;
};

/**
 * 棚アイテムの引用（PRD §6.3「棚アイテムの引用｜切り抜き画像を添付できる」）。
 *
 * アイテムは名前を持たない（PRD §2.3）ため、引用しても文字情報になるのはシリーズ名だけ。
 * その代わりシリーズ名は自動でハッシュタグにできる——これが「キーボードを開かずに投稿を完了できる」
 * を成立させる要。
 */
export type PostQuote = {
  seriesId: string;
  seriesName: string;
  itemId: string;
  /** 切り抜き写真が入るまでのプレースホルダの色（`CollectionItem.color` と同じ扱い）。 */
  itemColor: AccentColor;
};

export type Post = {
  id: string;
  author: PostAuthor;
  postedAt: string;
  /** 空でも投稿できる（PRD §6.3「入力項目はすべて任意・空でも投稿可能」）。 */
  body: string;
  tags: readonly string[];
  visibility: PostVisibility;
  likeCount: number;
  reactions: ReactionCounts;
  quote: PostQuote | null;
  /**
   * 自由写真（PRD §6.3「写真は自由。切り抜きなし、複数枚可」）。
   * 画像を持てるまでは色だけのプレースホルダで、写真の無い投稿もありうる。
   */
  photo: { accent: AccentColor } | null;
  /**
   * フォロー中タブの絞り込み用。Supabase接続時はフォロー関係から解決するので、
   * 投稿そのものの属性ではなくなる。
   */
  isFollowed: boolean;
};

export type PostComment = {
  id: string;
  postId: string;
  author: PostAuthor;
  postedAt: string;
  body: string;
};

/** 表記ゆれを増やさないため、タグは空白を落として `#` を1つだけ前置する。 */
export function toTag(name: string): string {
  const trimmed = name.trim().replace(/\s+/gu, '').replace(/^#+/u, '');
  return trimmed === '' ? '' : `#${trimmed}`;
}

/**
 * タグ候補（PRD §6.3「自由入力を主経路にしない。シリーズ名・キャラ名から候補を自動生成し、タップで付与」）。
 *
 * 引用したシリーズ名を先頭に置き、続けて定番の言い回しを並べる。**候補はアプリが出す文言なので
 * 商標の制約（PRD §0.1）が掛かる**——ユーザーが自由入力で何を書くかは別の話。
 */
export function suggestedTags(quote: PostQuote | null): string[] {
  const fromQuote = quote === null ? [] : [toTag(quote.seriesName)];
  return [...fromQuote, '#コンプ', '#ダブり', '#新入り', '#今日の戦利品', '#カプセルトイ'];
}

/** タグの付け外し。同じタグを二重に付けない。 */
export function toggleTag(tags: readonly string[], tag: string): string[] {
  return tags.includes(tag) ? tags.filter((current) => current !== tag) : [...tags, tag];
}

export function quoteFromSeriesItem(series: Series, item: CollectionItem): PostQuote {
  return {
    seriesId: series.id,
    seriesName: series.name,
    itemId: item.id,
    itemColor: item.color,
  };
}

/** 投稿は新しい順。新着タブの「リアクション数考慮」は件数が揃ってからサーバ側で効かせる（PRD §6.2）。 */
function sortByNewest(posts: readonly Post[]): Post[] {
  return [...posts].sort((a, b) => Date.parse(b.postedAt) - Date.parse(a.postedAt));
}

/**
 * タブ（＋さがすタブで選んだタグ）で表示する投稿を決める（PRD §6.2）。
 *
 * さがすタブでタグ未選択なら全件を出す。ここで空にすると、探し始める前の画面が
 * 何も無い状態になり「タグ経由で発見されうる」導線が伝わらないため。
 */
export function visiblePosts(
  tab: TimelineTab,
  posts: readonly Post[],
  selectedTag: string | null = null,
): Post[] {
  switch (tab) {
    case 'following':
      return sortByNewest(posts.filter((post) => post.isFollowed));
    case 'latest':
      return sortByNewest(posts);
    case 'search':
      return sortByNewest(selectedTag === null ? posts : posts.filter((post) => post.tags.includes(selectedTag)));
  }
}

/** さがすタブに出すタグの一覧。投稿に実際に付いているタグを、よく使われている順に並べる。 */
export function popularTags(posts: readonly Post[]): string[] {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([tag]) => tag);
}

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/**
 * 投稿時刻の相対表示。1週間より前は日付にする（「38日前」は誰も数えないため）。
 * `now` を引数で受けるのは、テストで時刻を固定できるようにするため。
 */
export function relativeTime(isoDate: string, now: Date = new Date()): string {
  const postedAt = Date.parse(isoDate);
  if (Number.isNaN(postedAt)) {
    return '';
  }

  const elapsed = now.getTime() - postedAt;
  if (elapsed < MINUTE) {
    return 'たった今';
  }
  if (elapsed < HOUR) {
    return `${Math.floor(elapsed / MINUTE)}分前`;
  }
  if (elapsed < DAY) {
    return `${Math.floor(elapsed / HOUR)}時間前`;
  }
  if (elapsed < 7 * DAY) {
    return `${Math.floor(elapsed / DAY)}日前`;
  }

  const date = new Date(postedAt);
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}
