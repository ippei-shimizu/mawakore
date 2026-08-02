import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, ButtonIcon, Icon } from '@/components/ui';
import { BorderWidth, Colors, Spacing } from '@/constants/theme';

import { TextField } from './text-field';

export type CommentComposerProps = {
  onSubmit: (body: string) => void;
};

/**
 * コメントの入力欄（PRD §6.6）。投稿詳細の下端に固定する。
 *
 * コメントは投稿と違って**文字が本体**なので、ここだけはキーボードを開く前提でよい
 * （PRD §6.3 の「キーボードを開かずに」は投稿作成側のゴール）。
 * 空のまま送れないよう送信ボタンは無効にする。
 */
export function CommentComposer({ onSubmit }: CommentComposerProps) {
  const [body, setBody] = useState('');
  const canSubmit = body.trim() !== '';

  const handleSubmit = () => {
    if (!canSubmit) {
      return;
    }
    onSubmit(body.trim());
    setBody('');
  };

  return (
    <View style={styles.root}>
      <View style={styles.field}>
        <TextField
          value={body}
          onChangeText={setBody}
          placeholder="コメントする…"
          accessibilityLabel="コメントを入力"
          returnKeyType="send"
          onSubmitEditing={handleSubmit}
        />
      </View>
      <Button variant="blue" size="md" disabled={!canSubmit} accessibilityLabel="コメントを送る" onPress={handleSubmit}>
        <ButtonIcon>
          <Icon name="paperplane.fill" size={16} />
        </ButtonIcon>
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    backgroundColor: Colors.surface,
    borderTopWidth: BorderWidth.thick,
    borderTopColor: Colors.ink,
  },
  field: {
    flex: 1,
  },
});
