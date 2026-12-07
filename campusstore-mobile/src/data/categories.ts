export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  { id: 'lecture', name: 'Lecture Stationery', image: 'notebooks' },
  { id: 'cafe', name: 'Campus Coffee', image: 'coffee' },
  { id: 'audio', name: 'Study Headphones', image: 'headphones' },
  { id: 'refill', name: 'Refill Bottles', image: 'bottles' },
];
