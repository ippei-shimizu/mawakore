import { useCallback, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Button, ButtonIcon, ButtonText, Card, Icon, Screen, ScreenHeader, Text, goBack } from '@/components/ui';
import { Spacing } from '@/constants/theme';

import { PostMedia } from './components/post-media';
import { ShelfQuotePicker } from './components/shelf-quote-picker';
import { TagPicker } from './components/tag-picker';
import { TextField } from './components/text-field';
import { VisibilityPicker } from './components/visibility-picker';
import {
  DEFAULT_POST_VISIBILITY,
  suggestedTags,
  toTag,
  toggleTag,
  type PostQuote,
  type PostVisibility,
} from './types';

/**
 * 投稿作成（PRD §6.3「投稿」）。
 *
 * ## このissue（#12）の範囲
 *
 * **投稿は保存されない。** Supabaseへの書き込みもR2への画像アップロードも別issue。
 * 写真ライブラリ・カメラも未接続（`features/capture` 側と同じ理由で、画像の取り込みは
 * まとめて別issueで入る）。ここで確定させるのは入力の順番と、それぞれの摩擦の無くし方だけ。
 *
 * ## 画面としての決定
 *
 * - **入力項目はすべて任意。空でも投稿できる**（PRD §6.3）。必須マークもバリデーションも置かない
 * - ゴールは**キーボードを開かずに投稿を完了できる**こと（PRD §6.3）。したがって
 *   タグは候補のタップを主経路にし、自由入力は畳んだ状態から明示的に開く二次導線に落とす
 * - 棚から引用するとシリーズ名のタグが自動で付く（PRD §6.3「棚から引用した場合は自動で入る」）
 * - 公開範囲は既定値が入った状態で出す（PRD §6.3「既定値を継承。変えたい時だけ触る」）
 */
export function PostComposerScreen() {
  const [quote, setQuote] = useState<PostQuote | null>(null);
  const [body, setBody] = useState('');
  const [tags, setTags] = useState<readonly string[]>([]);
  const [visibility, setVisibility] = useState<PostVisibility>(DEFAULT_POST_VISIBILITY);
  const [quotePickerOpen, setQuotePickerOpen] = useState(false);
  const [freeTagOpen, setFreeTagOpen] = useState(false);
  const [tagDraft, setTagDraft] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const candidates = useMemo(() => suggestedTags(quote), [quote]);
  // 自由入力で足したタグも候補列に並べる。付け外しの操作を1か所に集めるため。
  const shownTags = useMemo(
    () => [...candidates, ...tags.filter((tag) => !candidates.includes(tag))],
    [candidates, tags],
  );

  const handleSelectQuote = useCallback((selected: PostQuote) => {
    setQuote(selected);
    setQuotePickerOpen(false);
    // シリーズ名のタグを自動で付ける（PRD §6.3）。これが「キーボードを開かずに」の要。
    const seriesTag = toTag(selected.seriesName);
    setTags((current) => (current.includes(seriesTag) ? current : [...current, seriesTag]));
  }, []);

  const handleRemoveQuote = useCallback(() => {
    setQuote(null);
  }, []);

  const handleAddFreeTag = useCallback(() => {
    const tag = toTag(tagDraft);
    if (tag === '') {
      return;
    }
    setTags((current) => (current.includes(tag) ? current : [...current, tag]));
    setTagDraft('');
  }, [tagDraft]);

  if (submitted) {
    return (
      <Screen edges={['bottom']}>
        <ScreenHeader title="投稿をつくる" onBack={goBack} />
        <View style={styles.done}>
          <Card background="surface" style={styles.doneCard}>
            <Text variant="title">まだ投稿は届きません</Text>
            <Text variant="body" color="inkMuted">
              投稿の中身はこの画面で組み立てられていますが、送信先との接続はこれからです。
              いまは見た目と手順を確かめるためのプレースホルダです。
            </Text>
            <Button variant="neutral" onPress={goBack}>
              <ButtonText>とじる</ButtonText>
            </Button>
          </Card>
        </View>
      </Screen>
    );
  }

  return (
    <Screen edges={['bottom']}>
      <ScreenHeader title="投稿をつくる" onBack={goBack} />

      {/* 決まった数のセクションを縦に積むだけなので `ScrollView`。データの一覧ではない
          （一覧になる棚の引用候補は `ShelfQuotePicker` 側で仮想化している）。 */}
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Card padding="md" style={styles.section}>
          <Text variant="heading">しゃしん</Text>
          {quote === null ? (
            <>
              <Text variant="caption" color="inkMuted">
                棚から引用すると、シリーズ名のタグが自動で付きます。
              </Text>
              <View style={styles.mediaActions}>
                <Button
                  variant="yellow"
                  size="sm"
                  onPress={() => setQuotePickerOpen((current) => !current)}
                  accessibilityState={{ expanded: quotePickerOpen }}
                >
                  <ButtonIcon>
                    <Icon name="square.grid.3x3.fill" size={14} />
                  </ButtonIcon>
                  <ButtonText>棚から選ぶ</ButtonText>
                </Button>
                {/* 写真ライブラリ・カメラは未接続。押せる形にすると何も起きないので無効にする。 */}
                <Button variant="neutral" size="sm" disabled accessibilityLabel="写真を選ぶ（準備中）">
                  <ButtonIcon>
                    <Icon name="photo.fill" size={14} color="inkMuted" />
                  </ButtonIcon>
                  <ButtonText color="inkMuted">写真を選ぶ（準備中）</ButtonText>
                </Button>
              </View>
              {quotePickerOpen ? <ShelfQuotePicker onSelect={handleSelectQuote} /> : null}
            </>
          ) : (
            <>
              <PostMedia quote={quote} photo={null} />
              <Button variant="ghost" size="sm" onPress={handleRemoveQuote}>
                <ButtonText color="inkMuted">引用をはずす</ButtonText>
              </Button>
            </>
          )}
        </Card>

        <Card padding="md" style={styles.section}>
          <Text variant="heading">ひとこと</Text>
          <TextField
            multiline
            value={body}
            onChangeText={setBody}
            placeholder="出たときの気持ちをどうぞ（空のままでも投稿できます）"
            accessibilityLabel="ひとことを入力"
          />
        </Card>

        <Card padding="md" style={styles.section}>
          <Text variant="heading">タグ</Text>
          <Text variant="caption" color="inkMuted">
            タップで付け外しできます。
          </Text>
          <TagPicker
            tags={shownTags}
            selected={tags}
            onToggle={(tag) => setTags((current) => toggleTag(current, tag))}
          />
          {freeTagOpen ? (
            <View style={styles.freeTag}>
              <View style={styles.freeTagField}>
                <TextField
                  value={tagDraft}
                  onChangeText={setTagDraft}
                  placeholder="じぶんで入力"
                  accessibilityLabel="タグを入力"
                  returnKeyType="done"
                  onSubmitEditing={handleAddFreeTag}
                />
              </View>
              <Button variant="blue" size="sm" onPress={handleAddFreeTag}>
                <ButtonText>足す</ButtonText>
              </Button>
            </View>
          ) : (
            <Button variant="ghost" size="sm" onPress={() => setFreeTagOpen(true)}>
              <ButtonText color="inkMuted">じぶんで入力して足す</ButtonText>
            </Button>
          )}
        </Card>

        <Card padding="md" style={styles.section}>
          <Text variant="heading">だれに見せる</Text>
          <VisibilityPicker value={visibility} onChange={setVisibility} />
        </Card>
      </ScrollView>

      <View style={styles.footer}>
        <Button variant="coral" size="lg" style={styles.submit} onPress={() => setSubmitted(true)}>
          <ButtonText>投稿する</ButtonText>
        </Button>
        <Text variant="caption" color="inkSubtle" align="center">
          入力はぜんぶ任意です。まだ保存はされません（見た目を確認するためのプレースホルダ）
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    gap: Spacing.md,
  },
  section: {
    gap: Spacing.sm,
    alignItems: 'stretch',
  },
  mediaActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  freeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  freeTagField: {
    flex: 1,
  },
  footer: {
    gap: Spacing.xs,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
  },
  submit: {
    alignSelf: 'stretch',
  },
  done: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
  },
  doneCard: {
    gap: Spacing.md,
    alignItems: 'flex-start',
  },
});
