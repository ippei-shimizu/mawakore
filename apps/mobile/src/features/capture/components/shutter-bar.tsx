import { Pressable, StyleSheet, View } from 'react-native';

import { Button, ButtonIcon, ButtonText, Icon, Text } from '@/components/ui';
import { BorderWidth, Colors, Radius, Spacing, hardShadow } from '@/constants/theme';

import type { CaptureMode } from '../types';

export type ShutterBarProps = {
  mode: CaptureMode;
  /** 連写でここまでに撮った枚数。連写を終える導線を出すかの判断にも使う。 */
  shotCount: number;
  onShutter: () => void;
  /** 撮り終えてモーダルを閉じる。 */
  onFinish: () => void;
};

/**
 * シャッターまわりの操作（PRD §2「撮影・登録」）。
 *
 * 撮影後の入力はゼロ（PRD §2.3）なので、ここに出す操作は
 * 「撮る」「ライブラリから取り込む」「終える」だけに絞る。名前・メモの入力欄は作らない。
 */
export function ShutterBar({ mode, shotCount, onShutter, onFinish }: ShutterBarProps) {
  return (
    <View style={styles.root}>
      <View style={styles.row}>
        <View style={styles.side}>
          {/*
            ライブラリからの複数選択取り込み（PRD §2.2 C）は採用済みだが、写真ライブラリへの
            アクセス許可とセットで実装する必要があるため、ここでは押せない状態で位置だけ確定させる。
          */}
          <Button variant="neutral" size="sm" disabled accessibilityLabel="ライブラリから取り込む">
            <ButtonIcon>
              <Icon name="photo.on.rectangle" size={14} color="inkMuted" />
            </ButtonIcon>
            <ButtonText color="inkMuted">ライブラリ</ButtonText>
          </Button>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={mode === 'burst' ? '連写する' : '撮る'}
          onPress={onShutter}
          style={({ pressed }) => [styles.shutter, pressed ? styles.shutterPressed : null]}
        >
          <Icon name="camera.fill" size={26} />
        </Pressable>

        <View style={[styles.side, styles.sideEnd]}>
          {shotCount > 0 ? (
            <Button variant="green" size="sm" onPress={onFinish}>
              <ButtonText>できた</ButtonText>
            </Button>
          ) : (
            <Button variant="ghost" onPress={onFinish}>
              <ButtonText color="inkSubtle">やめる</ButtonText>
            </Button>
          )}
        </View>
      </View>

      {/* PRD §2.2 C のライブラリ取り込みは採用済みだが未実装。ボタンをdisabledにして
          存在だけ示す。「いつ用意する」といった開発都合の告知はUIに出さない。 */}
      <Text variant="caption" color="inkSubtle" align="center">
        ライブラリからのまとめて取り込みは準備中です
      </Text>
    </View>
  );
}

/** シャッターの直径。トークンの合成にして生の数値を持たないようにする。 */
const SHUTTER_SIZE = Spacing.xxxl + Spacing.xxl;

const styles = StyleSheet.create({
  root: {
    gap: Spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  side: {
    flex: 1,
    alignItems: 'flex-start',
  },
  sideEnd: {
    alignItems: 'flex-end',
  },
  shutter: {
    width: SHUTTER_SIZE,
    height: SHUTTER_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.pill,
    backgroundColor: Colors.coral,
    borderWidth: BorderWidth.heavy,
    borderColor: Colors.ink,
    ...hardShadow(5),
  },
  // 押すと影のぶんだけ沈む。`Button` と同じ手触りに揃える。
  shutterPressed: {
    transform: [{ translateX: 5 }, { translateY: 5 }],
    shadowOpacity: 0,
    elevation: 0,
  },
});
