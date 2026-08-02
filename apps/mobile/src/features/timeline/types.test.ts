import {
  REACTION_KINDS,
  popularTags,
  reactedEntries,
  reactionEntries,
  relativeTime,
  suggestedTags,
  toTag,
  toggleReaction,
  toggleTag,
  totalReactionCount,
  visiblePosts,
  visibilityLabel,
  type Post,
} from './types';

function post(overrides: Partial<Post> & Pick<Post, 'id'>): Post {
  return {
    author: { id: 'user-1', name: 'テスト', accent: 'coral' },
    postedAt: '2026-08-01T12:00:00+09:00',
    body: '',
    tags: [],
    visibility: 'public',
    likeCount: 0,
    reactions: {},
    quote: null,
    photo: null,
    isFollowed: false,
    ...overrides,
  };
}

describe('リアクションスタンプ（PRD §6.5）', () => {
  it('7種類すべてをPRDの並び順で返し、押されていない種類は0になる', () => {
    const entries = reactionEntries({ kabutta: 3 });

    expect(entries).toHaveLength(REACTION_KINDS.length);
    expect(entries.map((entry) => entry.label)).toEqual([
      '神引き',
      '出た！',
      'かぶった',
      'コンプおめ',
      'うらやま',
      '沼',
      'かわいい',
    ]);
    expect(entries[0].count).toBe(0);
    expect(entries[2].count).toBe(3);
  });

  it('押された種類だけを取り出せる（一覧の投稿カード用）', () => {
    expect(reactedEntries({}).map((entry) => entry.kind)).toEqual([]);
    expect(reactedEntries({ numa: 2, kawaii: 0 }).map((entry) => entry.kind)).toEqual(['numa']);
  });

  it('総数は押されていない種類を無視する', () => {
    expect(totalReactionCount({})).toBe(0);
    expect(totalReactionCount({ kamihiki: 12, compome: 8 })).toBe(20);
  });

  it('押す／取り消すで1件ずつ増減し、0を下回らない', () => {
    expect(toggleReaction({ deta: 1 }, 'deta', true).deta).toBe(2);
    expect(toggleReaction({ deta: 1 }, 'deta', false).deta).toBe(0);
    expect(toggleReaction({}, 'deta', false).deta).toBe(0);
  });
});

describe('公開範囲（PRD §6.3）', () => {
  it('3つとも文言を持つ', () => {
    expect(visibilityLabel('public')).toBe('だれでも');
    expect(visibilityLabel('followers')).toBe('フォロワーだけ');
    expect(visibilityLabel('private')).toBe('自分だけ');
  });
});

describe('タグ（PRD §6.3）', () => {
  it('空白を落として # をひとつだけ前置する', () => {
    expect(toTag('もちもち 動物園')).toBe('#もちもち動物園');
    expect(toTag('#コンプ')).toBe('#コンプ');
    expect(toTag('   ')).toBe('');
  });

  it('引用したシリーズ名を候補の先頭に出す', () => {
    const quote = { seriesId: 's', seriesName: 'もちもち動物園', itemId: 'i', itemColor: 'coral' } as const;

    expect(suggestedTags(quote)[0]).toBe('#もちもち動物園');
    expect(suggestedTags(null)[0]).not.toBe('#もちもち動物園');
  });

  it('付け外しで重複しない', () => {
    expect(toggleTag([], '#コンプ')).toEqual(['#コンプ']);
    expect(toggleTag(['#コンプ'], '#コンプ')).toEqual([]);
  });

  it('よく使われているタグから順に並べる', () => {
    const posts = [
      post({ id: '1', tags: ['#A', '#B'] }),
      post({ id: '2', tags: ['#B'] }),
      post({ id: '3', tags: ['#B', '#C'] }),
    ];

    expect(popularTags(posts)).toEqual(['#B', '#A', '#C']);
    expect(popularTags([])).toEqual([]);
  });
});

describe('タブごとの絞り込み（PRD §6.2）', () => {
  const followed = post({ id: 'followed', isFollowed: true, postedAt: '2026-08-01T09:00:00+09:00' });
  const stranger = post({ id: 'stranger', tags: ['#新着タグ'], postedAt: '2026-08-01T10:00:00+09:00' });
  const posts = [followed, stranger];

  it('フォロー中はフォローした人の投稿だけ', () => {
    expect(visiblePosts('following', posts).map((item) => item.id)).toEqual(['followed']);
  });

  it('新着はフォロー外も含めて新しい順', () => {
    expect(visiblePosts('latest', posts).map((item) => item.id)).toEqual(['stranger', 'followed']);
  });

  it('さがすはタグ未選択なら全件、選ぶとそのタグだけ', () => {
    expect(visiblePosts('search', posts)).toHaveLength(2);
    expect(visiblePosts('search', posts, '#新着タグ').map((item) => item.id)).toEqual(['stranger']);
    expect(visiblePosts('search', posts, '#無いタグ')).toEqual([]);
  });
});

describe('投稿時刻の相対表示', () => {
  const now = new Date('2026-08-02T12:00:00Z');

  it('経過時間に応じて単位が変わる', () => {
    expect(relativeTime('2026-08-02T11:59:30Z', now)).toBe('たった今');
    expect(relativeTime('2026-08-02T11:30:00Z', now)).toBe('30分前');
    expect(relativeTime('2026-08-02T09:00:00Z', now)).toBe('3時間前');
    expect(relativeTime('2026-07-31T12:00:00Z', now)).toBe('2日前');
  });

  it('1週間より前は日付にする', () => {
    expect(relativeTime('2026-07-01T12:00:00Z', now)).toMatch(/^7月1日$/);
  });

  it('壊れた日付でも落ちない', () => {
    expect(relativeTime('', now)).toBe('');
  });
});
