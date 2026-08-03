import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Weight = 'medium' | 'bold' | 'extraBold' | 'black';

export type TextProps = RNTextProps & {
  weight?: Weight;
};

/** デフォルトフォント（M PLUS Rounded 1c）・テーマ色を適用したTextの再エクスポート層。 */
export function Text({ style, weight = 'medium', ...props }: TextProps) {
  const theme = useTheme();
  return (
    <RNText
      style={[{ fontFamily: Fonts?.[weight], color: theme.text, fontSize: 14 }, style]}
      {...props}
    />
  );
}
