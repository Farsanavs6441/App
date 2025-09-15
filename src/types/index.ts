export interface Item {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  color: string;
  style: string[];
  inStock: boolean;
}

export interface Outfit {
  id: string;
  title: string;
  tags: string[];
  top: Item;
  bottom: Item;
  footwear: Item;
  outerwear?: Item;
  likes: number;
}

export interface Filter {
  id: string;
  label: string;
  type: 'category' | 'color' | 'style' | 'price';
  value: string;
  active: boolean;
}

export type ViewMode = 'grid' | 'list';