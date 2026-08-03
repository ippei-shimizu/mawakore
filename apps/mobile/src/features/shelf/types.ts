export type ShelfItem = {
  id: string;
  emoji: string;
  color: string;
};

export type Shelf = {
  id: string;
  name: string;
  progressLabel: string;
  isComplete: boolean;
  badgeColor: string;
  items: ShelfItem[];
};
