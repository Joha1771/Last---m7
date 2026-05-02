"use client";

import Link from "next/link";
import { ShoppingBag, ArrowRight } from "lucide-react";
import CartItem from "@/components/CartItem";
import { useCart } from "@/context/CartContext";
import Button from "@/components/Button";

export default function CartPage() {
  const { items, totalItems, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <ShoppingBag size={64} className="text-gray-200 mx-auto mb-6" />
        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          Your cart is empty
        </h1>
        <p className="text-gray-400 mb-8">
          Looks like you haven&apos;t added anything to your cart yet.
        </p>
        <Link href="/products">
          <Button size="lg">
            Continue Shopping
            <ArrowRight size={18} />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
        Shopping Cart
      </h1>
      <p className="text-gray-400 text-sm mb-8">
        {totalItems} item{totalItems !== 1 ? "s" : ""} in your cart
      </p>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-3">
          {items.map((item) => (
            <CartItem key={item.product.id} item={item} />
          ))}
          <button
            onClick={clearCart}
            className="text-sm text-red-400 hover:text-red-600 transition-colors mt-2"
          >
            Clear entire cart
          </button>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-24">
            <h2 className="text-lg font-bold text-gray-900 mb-6">
              Order Summary
            </h2>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal ({totalItems} items)</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600 font-semibold">
                  {totalPrice >= 99 ? "Free" : "$9.99"}
                </span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Tax (10%)</span>
                <span>${(totalPrice * 0.1).toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-gray-900">
                <span>Total</span>
                <span>
                  $
                  {(totalPrice * 1.1 + (totalPrice >= 99 ? 0 : 9.99)).toFixed(
                    2,
                  )}
                </span>
              </div>
            </div>

            {totalPrice < 99 && (
              <p className="text-xs text-indigo-600 bg-indigo-50 rounded-xl p-3 mb-4 text-center">
                Add ${(99 - totalPrice).toFixed(2)} more for free shipping!
              </p>
            )}

            <Link href="/checkout" className="block">
              <Button size="lg" fullWidth>
                Proceed to Checkout
                <ArrowRight size={18} />
              </Button>
            </Link>
            <Link
              href="/products"
              className="block text-center text-sm text-gray-400 hover:text-indigo-600 transition-colors mt-3"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
