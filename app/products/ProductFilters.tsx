"use client";

import { useRouter, useSearchParams } from "next/navigation";

interface ProductFiltersProps {
  categories: string[];
  activeCategory?: string;
  activeSort?: string;
}

export default function ProductFilters({
  categories,
  activeCategory,
  activeSort,
}: ProductFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function updateParam(key: string, value: string | undefined) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/products?${params.toString()}`);
  }

  return (
    <div className="space-y-6">
      {/* Sort */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <h3 className="font-semibold text-gray-900 mb-4 text-sm">Sort By</h3>
        <div className="space-y-2">
          {[
            { label: "Recommended", value: "" },
            { label: "Name A–Z", value: "name" },
            { label: "Price: Low to High", value: "price_asc" },
            { label: "Price: High to Low", value: "price_desc" },
          ].map((opt) => (
            <button
              key={opt.value}
              onClick={() => updateParam("sort", opt.value || undefined)}
              className={`w-full text-left text-sm px-3 py-2 rounded-xl transition-colors ${
                (activeSort ?? "") === opt.value
                  ? "bg-indigo-50 text-indigo-700 font-semibold"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      {categories.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <h3 className="font-semibold text-gray-900 mb-4 text-sm">Category</h3>
          <div className="space-y-2">
            <button
              onClick={() => updateParam("category", undefined)}
              className={`w-full text-left text-sm px-3 py-2 rounded-xl transition-colors ${
                !activeCategory
                  ? "bg-indigo-50 text-indigo-700 font-semibold"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => updateParam("category", cat)}
                className={`w-full text-left text-sm px-3 py-2 rounded-xl transition-colors ${
                  activeCategory === cat
                    ? "bg-indigo-50 text-indigo-700 font-semibold"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
