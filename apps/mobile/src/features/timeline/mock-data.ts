import { findMockSeries, mockShelves } from '@/features/shelf/mock-data';
import type { Series } from '@/features/shelf/types';

import { quoteFromSeriesItem, type Post, type PostAuthor, type PostComment, type PostQuote } from './types';

/**
 * Supabase未構築のあいだ、タイムラインを動かすためのモックデータ。
 *
 * **登場する人物・投稿はすべて架空。** 実在のアカウント・人物・商品名は使わない。
 * シリーズ名は棚のモック（`features/shelf/mock-data`）から引いている——コレクションデータの
 * モック供給元はそちらだけ、という取り決めを守るため。
 *
 * 投稿本文とハッシュタグは**ユーザー生成コンテンツ扱い**なので、商標の制約（PRD §0.1）の
 * 対象外である。実際のコミュニティで使われている言い回しをそのまま置いている。
 * 一方、アプリが出す文言（画面の見出し・タグ候補）はこの限りではない。
 */

/** 相対表示（「2時間前」）が効いている状態を確認したいので、現在時刻からの差で作る。 */
const NOW = Date.now();

function hoursAgo(hours: number): string {
  return new Date(NOW - hours * 60 * 60 * 1000).toISOString();
}

const authors = {
  me: { id: 'user-me', name: 'じぶん', accent: 'coral' },
  kapuko: { id: 'user-kapuko', name: 'かぷ子', accent: 'yellow' },
  mawaru: { id: 'user-mawaru', name: 'まわる', accent: 'blue' },
  yunoha: { id: 'user-yunoha', name: 'ゆのは', accent: 'green' },
  koromochi: { id: 'user-koromochi', name: 'ころもち', accent: 'pink' },
  shizuku: { id: 'user-shizuku', name: 'しずく', accent: 'violet' },
  tanukichi: { id: 'user-tanukichi', name: 'たぬ吉', accent: 'coral' },
} as const satisfies Record<string, PostAuthor>;

/** 投稿作成画面で「自分」として振る舞う人。認証が入るまでの仮置き。 */
export const mockViewer: PostAuthor = authors.me;

/**
 * 棚の何番目のアイテムを引用するかだけ決めて、実体は棚のモックから取る。
 * 棚のモックが変わっても壊れないよう、シリーズが見つからなければ引用なしに落とす。
 */
function quoteOf(seriesId: string, index: number): PostQuote | null {
  const series: Series | undefined = findMockSeries(seriesId);
  if (series === undefined) {
    return null;
  }
  const item = series.items[index % series.items.length];
  if (item === undefined) {
    return null;
  }
  return quoteFromSeriesItem(series, item);
}

export const mockPosts: readonly Post[] = [
  {
    id: 'post-1',
    author: authors.kapuko,
    postedAt: hoursAgo(2),
    body: 'もちもち動物園ぜんぶ揃った〜！ 最後のひとつが遠かった…… ようやくコンプです',
    tags: ['#もちもち動物園', '#コンプ', '#ガチャ活'],
    visibility: 'public',
    likeCount: 42,
    reactions: { kamihiki: 12, compome: 8, urayama: 3 },
    quote: quoteOf('series-mochi-zoo', 0),
    photo: null,
    isFollowed: true,
  },
  {
    id: 'post-2',
    author: authors.mawaru,
    postedAt: hoursAgo(5),
    body: '深海生物コレクション、3回まわして2回おなじ子。かぶりも並べるとかわいいのでヨシとします',
    tags: ['#深海生物コレクション', '#ダブり'],
    visibility: 'public',
    likeCount: 17,
    reactions: { kabutta: 9, kawaii: 4 },
    quote: quoteOf('series-deep-sea', 1),
    photo: null,
    isFollowed: true,
  },
  {
    id: 'post-3',
    author: authors.tanukichi,
    postedAt: hoursAgo(9),
    body: 'ねむねむ猫ずかん、気づいたら机がぜんぶ猫になっていた',
    tags: ['#ねむねむ猫ずかん', '#今日の戦利品'],
    visibility: 'followers',
    likeCount: 31,
    reactions: { numa: 15, kawaii: 7 },
    quote: quoteOf('series-sleepy-cats', 2),
    photo: null,
    isFollowed: true,
  },
  {
    id: 'post-4',
    author: authors.yunoha,
    postedAt: hoursAgo(20),
    // まだ誰にも届いていない投稿。いいね0・リアクション0・コメント0の見え方をここで確認する。
    body: '駅前に設置台が増えてた。平日の昼でも人がならんでる',
    tags: ['#設置台メモ'],
    visibility: 'public',
    likeCount: 0,
    reactions: {},
    quote: null,
    photo: { accent: 'blue' },
    isFollowed: false,
  },
  {
    id: 'post-5',
    author: authors.koromochi,
    postedAt: hoursAgo(28),
    // 本文が空の投稿（PRD §6.3「入力項目はすべて任意・空でも投稿可能」）。写真だけで成立する。
    body: '',
    tags: ['#今日の戦利品'],
    visibility: 'public',
    likeCount: 5,
    reactions: { kawaii: 2 },
    quote: null,
    photo: { accent: 'pink' },
    isFollowed: false,
  },
  {
    id: 'post-6',
    author: authors.shizuku,
    postedAt: hoursAgo(44),
    body: 'ミニチュア喫茶店セット、ずっと欲しかったコーヒーミルがやっと出ました',
    tags: ['#ミニチュア喫茶店セット', '#カプセルトイ'],
    visibility: 'public',
    likeCount: 23,
    reactions: { deta: 6, urayama: 2 },
    quote: quoteOf('series-mini-cafe', 0),
    photo: null,
    isFollowed: false,
  },
];

/**
 * コメント（PRD §6.6 ★MVP必須）。「これどこで売ってた？」の情報交換が成立している状態を置く。
 * コメントが1件も無い投稿（post-4, post-5）も混ぜてある。
 */
export const mockComments: readonly PostComment[] = [
  {
    id: 'comment-1',
    postId: 'post-1',
    author: authors.mawaru,
    postedAt: hoursAgo(1),
    body: 'おめでとうございます！ どこで見つけましたか？ ずっと探してます',
  },
  {
    id: 'comment-2',
    postId: 'post-1',
    author: authors.kapuko,
    postedAt: hoursAgo(1),
    body: '北口の専門店に先週入荷してましたよ〜 まだ残ってるかも',
  },
  {
    id: 'comment-3',
    postId: 'post-1',
    author: authors.shizuku,
    postedAt: hoursAgo(1),
    body: 'ぜんぶ並んでるの壮観……！',
  },
  {
    id: 'comment-4',
    postId: 'post-2',
    author: authors.koromochi,
    postedAt: hoursAgo(4),
    body: 'かぶったやつ、向きを変えて置くと群れっぽくて好きです',
  },
  {
    id: 'comment-5',
    postId: 'post-3',
    author: authors.yunoha,
    postedAt: hoursAgo(8),
    body: '机の上が平和でうらやましい',
  },
  {
    id: 'comment-6',
    postId: 'post-6',
    author: authors.tanukichi,
    postedAt: hoursAgo(40),
    body: 'これ、ミルだけ人気で品切れてること多いですよね',
  },
];

/**
 * 投稿作成で「棚から選ぶ」に出す引用の候補（PRD §6.3, §19.3）。
 *
 * 非公開の棚のアイテムも候補に出す。棚の公開設定は棚を見せるかどうかの話で、
 * そこから1つ引用して投稿するかどうかは投稿側の公開範囲で決まるため（PRD §6.1 の優先ルール）。
 */
export function mockQuoteCandidates(): PostQuote[] {
  return mockShelves.flatMap((shelf) =>
    shelf.series.flatMap((series) => series.items.map((item) => quoteFromSeriesItem(series, item))),
  );
}

export function findMockPost(postId: string): Post | undefined {
  return mockPosts.find((post) => post.id === postId);
}

export function commentsForPost(postId: string): PostComment[] {
  return mockComments.filter((comment) => comment.postId === postId);
}
