export interface Product {
  id: number;
  name: string;
  category: 'clothes' | 'shoes';
  age: string;
  price: number;
  available: boolean;
  image: string;
  badge?: 'New' | 'Best Seller';
}

export type SortOption = 'price-low-high' | 'price-high-low' | 'newest';

export interface FilterState {
  search: string;
  category: 'all' | 'clothes' | 'shoes';
  age: 'all' | '0-1' | '1-2' | '2-3';
  status: 'all' | 'available' | 'sold-out';
  sort: SortOption;
}

export type ViewMode = 'grid' | 'list';
