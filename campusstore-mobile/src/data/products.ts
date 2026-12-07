export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'spiral-notebook',
    categoryId: 'lecture',
    name: 'A5 Spiral Notebook',
    price: 65,
    quantity: '1 notebook',
    image: 'spiral-notebook',
  },
  {
    id: 'writing-pen',
    categoryId: 'lecture',
    name: 'Black Click Pen',
    price: 15,
    quantity: '1 pen',
    image: 'writing-pen',
  },
  {
    id: 'latte',
    categoryId: 'cafe',
    name: 'Campus Latte',
    price: 80,
    quantity: '200 ml',
    image: 'latte',
  },
  {
    id: 'cold-brew',
    categoryId: 'cafe',
    name: 'Iced Milk Coffee',
    price: 90,
    quantity: '300 ml',
    image: 'cold-brew',
  },
  {
    id: 'headphones',
    categoryId: 'audio',
    name: 'Library Headphones',
    price: 799,
    quantity: '1 pair',
    image: 'headphones',
  },
  {
    id: 'earbuds',
    categoryId: 'audio',
    name: 'Pocket Wireless Earbuds',
    price: 999,
    quantity: '1 pair with case',
    image: 'earbuds',
  },
  {
    id: 'campus-bottle',
    categoryId: 'refill',
    name: 'Campus Flask',
    price: 349,
    quantity: '750 ml',
    image: 'campus-bottle',
  },
  {
    id: 'sports-bottle',
    categoryId: 'refill',
    name: 'Clear Water Bottle',
    price: 20,
    quantity: '500 ml',
    image: 'sports-bottle',
  },
];
