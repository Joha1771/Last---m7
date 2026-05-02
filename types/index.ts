export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  old_price: number | null;
  discount: number;
  image_url: string;
  category: string;
  subcategory: string;
  weights: string[];
  in_stock: boolean;
  brand: string;
  is_hit: boolean;
  is_promo: boolean;
  type: string;
  stock_quantity: number;
  created_at: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CheckoutFormData {
  full_name: string;
  email: string;
  address: string;
  city: string;
  postal_code: string;
  country: string;
}
