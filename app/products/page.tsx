import { Metadata } from "next";
import { Suspense } from "react";
import { getProducts } from "@/lib/services/products";
import { getCategories } from "@/lib/services/categories";
import ProductCard from "@/components/ProductCard";
import { ProductGridSkeleton } from "@/components/Skeletons";
import ProductFilters from "./ProductFilters";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "All Products",
  description: "Browse our full range of tech products.",
};

interface ProductsPageProps {
  searchParams: Promise<{ category?: string; q?: string; sort?: string }>;
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const params = await searchParams;
  const { category, q, sort } = params;

  const [allProducts, categories] = await Promise.all([
    getProducts(category),
    getCategories(),
  ]);

  let products = allProducts;

  // Search filter
  if (q) {
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q.toLowerCase()) ||
        p.description?.toLowerCase().includes(q.toLowerCase()),
    );
  }

  // Sort
  if (sort === "price_asc") {
    products = [...products].sort((a, b) => a.price - b.price);
  } else if (sort === "price_desc") {
    products = [...products].sort((a, b) => b.price - a.price);
  } else if (sort === "name") {
    products = [...products].sort((a, b) => a.name.localeCompare(b.name));
  }

  const activeCategory = category
    ? categories.find((c) => c === category)
    : undefined;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-400 mb-6">
        <span>Home</span>
        <span className="mx-2">/</span>
        <span className="text-gray-900 font-medium">
          {activeCategory
            ? activeCategory
            : q
              ? `Search: "${q}"`
              : "All Products"}
        </span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 shrink-0">
          <ProductFilters
            categories={categories}
            activeCategory={category}
            activeSort={sort}
          />
        </aside>

        {/* Products Grid */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900">
              {activeCategory
                ? activeCategory
                : q
                  ? `Results for "${q}"`
                  : "All Products"}
              <span className="ml-2 text-base font-normal text-gray-400">
                ({products.length})
              </span>
            </h1>
          </div>

          <Suspense fallback={<ProductGridSkeleton />}>
            {products.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No products found
                </h3>
                <p className="text-gray-400 text-sm">
                  Try adjusting your filters or search query.
                </p>
              </div>
            )}
          </Suspense>
        </div>
      </div>
    </div>
  );
}
