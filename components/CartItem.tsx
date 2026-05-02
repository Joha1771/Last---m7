"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItem as CartItemType } from "@/types";
import { useCart } from "@/context/CartContext";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { removeItem, updateQuantity } = useCart();

  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-gray-100">
      <div className="relative w-20 h-20 shrink-0 rounded-xl overflow-hidden bg-gray-50">
        <Image
          src={
            item.product.image_url ||
            "https://via.placeholder.com/80x80?text=Product"
          }
          alt={item.product.name}
          fill
          className="object-cover"
          sizes="80px"
        />
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-gray-900 text-sm leading-snug truncate">
          {item.product.name}
        </h3>
        <p className="text-xs text-gray-400 mt-0.5">
          ${item.product.price.toFixed(2)} each
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
          className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:border-indigo-400 hover:text-indigo-600 transition-colors"
          aria-label="Decrease quantity"
        >
          <Minus size={12} />
        </button>
        <span className="w-8 text-center font-semibold text-sm text-gray-900">
          {item.quantity}
        </span>
        <button
          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
          className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:border-indigo-400 hover:text-indigo-600 transition-colors"
          aria-label="Increase quantity"
        >
          <Plus size={12} />
        </button>
      </div>

      <div className="text-right">
        <p className="font-bold text-gray-900">
          ${(item.product.price * item.quantity).toFixed(2)}
        </p>
        <button
          onClick={() => removeItem(item.product.id)}
          className="mt-1 text-xs text-red-400 hover:text-red-600 transition-colors flex items-center gap-1"
          aria-label="Remove item"
        >
          <Trash2 size={12} />
          Remove
        </button>
      </div>
    </div>
  );
}
