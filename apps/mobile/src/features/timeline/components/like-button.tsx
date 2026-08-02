import { Button, ButtonIcon, ButtonText, Icon } from '@/components/ui';

export type LikeButtonProps = {
  count: number;
  liked: boolean;
  onPress: () => void;
};

/**
 * いいね（PRD §6.5）。ワンタップで、数はそのまま表示する。
 *
 * 最も軽い反応の受け皿という位置づけなので、スタンプより先に目に入る位置に、
 * スタンプより大きく置く。押した状態は色で示す。
 */
export function LikeButton({ count, liked, onPress }: LikeButtonProps) {
  return (
    <Button
      variant={liked ? 'pink' : 'neutral'}
      size="sm"
      accessibilityLabel={`いいね ${count}`}
      accessibilityState={{ selected: liked }}
      onPress={onPress}
    >
      <ButtonIcon>
        <Icon name={liked ? 'heart.fill' : 'heart'} size={14} />
      </ButtonIcon>
      <ButtonText>{`いいね ${count}`}</ButtonText>
    </Button>
  );
}
