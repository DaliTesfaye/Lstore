export type ProductCategory = 
  | 'psn_cards' 
  | 'fc_coins' 
  | 'pre_orders' 
  | 'games' 
  | 'subscriptions';

export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  price: number;
  tag?: string | null;
  image_url?: string | null;
  description?: string | null;
  is_available: boolean;
  specs?: string[] | null;
  created_at?: string;
}