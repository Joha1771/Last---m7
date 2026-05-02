import { CartItem, CheckoutFormData } from "@/types";

// Orders table does not exist in the current DB.
export async function getUserOrders(): Promise<
  { id: string; total: number; status: string; created_at: string; items_count: number }[]
> {
  return [];
}

export async function createOrder(
  _userId: string,
  _cartItems: CartItem[],
  _total: number,
  _formData: CheckoutFormData
): Promise<{ id: string } | null> {
  // Simulate order - replace with real Supabase insert once orders table is created.
  return { id: Math.random().toString(36).slice(2, 10).toUpperCase() };
}
