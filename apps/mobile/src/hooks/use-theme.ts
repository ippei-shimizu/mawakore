import { Colors } from '@/constants/theme';

/**
 * 現在適用中のカラートークンを返す。
 *
 * まわコレはOSのライト/ダークには追従しない（`app.json` の `userInterfaceStyle` は `light` 固定）。
 * 見た目の切り替えはOSの外観設定ではなく、ユーザーが選ぶ着せ替えテーマで行うため（PRD §12.2:
 * テーマは「閲覧者の設定に従う」）。着せ替えを実装する際は、このhookが選択中テーマの
 * トークンを返すように差し替える——**呼び出し側は`constants/theme`の`Colors`を直接importせず、
 * 必ずこのhook経由で色を取得すること**（PRD §12.5: 個別の画面に色をハードコードしない）。
 */
export function useTheme() {
  return Colors;
}
