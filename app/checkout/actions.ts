"use server";

import { createOrder as createOrderService } from "@/lib/services/orders";
import { CartItem, CheckoutFormData } from "@/types";

export async function createOrder(
  userId: string,
  items: CartItem[],
  total: number,
  formData: CheckoutFormData,
) {
  return createOrderService(userId, items, total, formData);
}
