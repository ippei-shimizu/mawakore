import { StyleSheet, View } from 'react-native';

import { Badge, BadgeText, CapsuleFigure, Icon, Text } from '@/components/ui';
import { BorderWidth, Colors, Radius, Spacing } from '@/constants/theme';

import type { Post } from '../types';

export type PostMediaProps = {
  quote: Post['quote'];
  photo: Post['photo'];
  /** 一覧の中か、投稿詳細か。写真枠の高さだけが変わる。 */
  size?: 'card' | 'detail';
};

/**
 * 投稿に添える絵の部分。棚アイテムの引用（PRD §6.3）と自由写真（同）の2種類がある。
 *
 * 引用は切り抜き済みのアイテムなので、写真枠ではなくカプセルとして見せ、
 * どのシリーズから引いたかをそのまま出す。アイテムは名前を持たない（PRD §2.3）ため、
 * 文字にできるのはシリーズ名だけ。
 *
 * **写真そのものはまだ扱えない**（画像の取り込み・R2アップロードは別issue）ので、
 * 自由写真は枠と断り書きだけのプレースホルダにしてある。
 */
export function PostMedia({ quote, photo, size = 'card' }: PostMediaProps) {
  if (quote !== null) {
    return (
      <View style={[styles.quote, size === 'detail' ? styles.quoteDetail : null]}>
        <CapsuleFigure color={quote.itemColor} size={size === 'detail' ? 72 : 56} rotation={-6} />
        <View style={styles.quoteText}>
          <Badge color="surfaceRaised">
            <Icon name="square.grid.3x3.fill" size={12} color="inkMuted" />
            <BadgeText color="inkMuted">棚から引用</BadgeText>
          </Badge>
          <Text variant="heading" numberOfLines={2}>
            {quote.seriesName}
          </Text>
        </View>
      </View>
    );
  }

  if (photo !== null) {
    return (
      <View style={[styles.photo, size === 'detail' ? styles.photoDetail : null]}>
        <Icon name="photo.fill" size={size === 'detail' ? 40 : 28} color="metalDark" />
        {/* 画像の取り込みが入るまでの枠であることを画面上でも分かるようにしておく。 */}
        <Text variant="caption" color="inkSubtle" align="center">
          写真プレースホルダ（画像は未接続）
        </Text>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  quote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
    backgroundColor: Colors.surface,
    borderWidth: BorderWidth.thin,
    borderColor: Colors.ink,
    borderRadius: Radius.md,
  },
  quoteDetail: {
    padding: Spacing.lg,
  },
  quoteText: {
    flex: 1,
    gap: Spacing.xs,
    alignItems: 'flex-start',
  },
  photo: {
    height: 132,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    backgroundColor: Colors.surfaceSunken,
    borderWidth: BorderWidth.thin,
    borderColor: Colors.ink,
    borderRadius: Radius.md,
  },
  photoDetail: {
    height: 200,
  },
});
