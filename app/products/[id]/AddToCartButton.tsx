"use client";

import { useState } from "react";
import { ShoppingCart, Zap } from "lucide-react";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import Button from "@/components/Button";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);

  return (
    <div className="space-y-4">
      {/* Quantity Selector */}
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-gray-700">Quantity:</span>
        <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="px-3 py-2 text-gray-600 hover:bg-gray-50 transition-colors text-lg font-medium"
          >
            −
          </button>
          <span className="px-4 py-2 font-semibold text-gray-900 min-w-[3rem] text-center">
            {qty}
          </span>
          <button
            onClick={() => setQty((q) => q + 1)}
            className="px-3 py-2 text-gray-600 hover:bg-gray-50 transition-colors text-lg font-medium"
          >
            +
          </button>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        <Button
          size="lg"
          fullWidth
          onClick={() => {
            for (let i = 0; i < qty; i++) addItem(product);
          }}
        >
          <ShoppingCart size={18} />
          Add to Cart
        </Button>
        <Button
          size="lg"
          variant="secondary"
          fullWidth
          onClick={() => {
            for (let i = 0; i < qty; i++) addItem(product);
            window.location.href = "/checkout";
          }}
        >
          <Zap size={18} />
          Buy Now
        </Button>
      </div>
    </div>
  );
}
