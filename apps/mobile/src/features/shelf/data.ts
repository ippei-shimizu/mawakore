import { Colors } from '@/constants/theme';
import type { Shelf } from '@/features/shelf/types';

// issue #8: デザイン検証のためのダミーデータ。Supabase連携は別issueで対応する。
export const shelves: Shelf[] = [
  {
    id: 'machiboke',
    name: 'まちぼうけシリーズ',
    progressLabel: '5/5',
    isComplete: true,
    badgeColor: Colors.light.accentGreen,
    items: [
      { id: '1', emoji: '🐸', color: '#DFF3E4' },
      { id: '2', emoji: '🦕', color: '#E8F0DC' },
      { id: '3', emoji: '🐻', color: '#F3E7D8' },
      { id: '4', emoji: '🐱', color: '#FBEAD9' },
      { id: '5', emoji: '🧢', color: '#FDEBD8' },
    ],
  },
  {
    id: 'retro-game',
    name: 'レトロゲームミニチュア',
    progressLabel: '4/6',
    isComplete: false,
    badgeColor: Colors.light.accentYellow,
    items: [
      { id: '1', emoji: '☕', color: '#F3E7D2' },
      { id: '2', emoji: '🏠', color: '#DDE8F0' },
      { id: '3', emoji: '🍄', color: '#F6DCCB' },
    ],
  },
  {
    id: 'y2k-gadget',
    name: 'Y2Kガジェットコレクション',
    progressLabel: '7/8',
    isComplete: false,
    badgeColor: Colors.light.accentBlue,
    items: [
      { id: '1', emoji: '🌳', color: '#DCE9D3' },
      { id: '2', emoji: '🌸', color: '#F6E0D5' },
      { id: '3', emoji: '🐦', color: '#DEE1E6' },
      { id: '4', emoji: '👻', color: '#F0EEE3' },
    ],
  },
  {
    id: 'animal-figure',
    name: 'どうぶつフィギュア',
    progressLabel: '3/5',
    isComplete: false,
    badgeColor: Colors.light.accentPurple,
    items: [
      { id: '1', emoji: '🐱', color: '#FBEAD9' },
      { id: '2', emoji: '🐸', color: '#DFF3E4' },
      { id: '3', emoji: '🐻', color: '#F3E7D8' },
    ],
  },
];

export function getShelfById(id: string | undefined) {
  return shelves.find((shelf) => shelf.id === id);
}
