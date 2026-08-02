import { fireEvent, render } from '@testing-library/react-native';

import type { Post } from '../types';
import { PostCard } from './post-card';

function buildPost(overrides: Partial<Post> = {}): Post {
  return {
    id: 'post-test',
    author: { id: 'user-test', name: 'てすと', accent: 'coral' },
    postedAt: new Date().toISOString(),
    body: 'テスト用の投稿',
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

describe('PostCard', () => {
  it('いいね0・コメント0でも数をそのまま出す（0が数字だけで漏れないこと）', async () => {
    const { getByText } = await render(<PostCard post={buildPost()} commentCount={0} onPress={jest.fn()} />);

    expect(getByText('いいね 0')).toBeTruthy();
    expect(getByText('コメント 0')).toBeTruthy();
  });

  it('リアクションが1件も無ければスタンプを出さない（PRD §6.5 一覧は押されたものだけ）', async () => {
    const { queryByText } = await render(<PostCard post={buildPost()} commentCount={0} onPress={jest.fn()} />);

    expect(queryByText('神引き 0')).toBeNull();
    expect(queryByText('かわいい 0')).toBeNull();
  });

  it('押されたスタンプは種類ごとの数と一緒に出す（PRD §6.5）', async () => {
    const post = buildPost({ reactions: { kabutta: 3, kawaii: 0 } });

    const { getByText, queryByText } = await render(
      <PostCard post={post} commentCount={0} onPress={jest.fn()} />,
    );

    expect(getByText('かぶった 3')).toBeTruthy();
    expect(queryByText('かわいい 0')).toBeNull();
  });

  it('本文が空の投稿でも成立する（PRD §6.3 空でも投稿可能）', async () => {
    const post = buildPost({ body: '', tags: ['#今日の戦利品'] });

    const { getByText } = await render(<PostCard post={post} commentCount={0} onPress={jest.fn()} />);

    expect(getByText('#今日の戦利品')).toBeTruthy();
  });

  it('カード全体が投稿詳細への入り口になっている', async () => {
    const onPress = jest.fn();

    const { getByLabelText } = await render(
      <PostCard post={buildPost()} commentCount={0} onPress={onPress} />,
    );
    await fireEvent.press(getByLabelText('てすとの投稿を開く'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
