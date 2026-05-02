import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Zap, Shield, Truck, HeadphonesIcon } from "lucide-react";
import { getFeaturedProducts } from "@/lib/services/products";
import { getCategories } from "@/lib/services/categories";
import ProductCard from "@/components/ProductCard";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "TechStore — Premium Tech Products",
  description:
    "Shop the latest laptops, desktops, peripherals and PC parts at the best prices.",
};

const features = [
  { icon: Truck, title: "Free Shipping", desc: "On orders over $99" },
  { icon: Shield, title: "3-Year Warranty", desc: "On-site for peace of mind" },
  { icon: Zap, title: "Amazing Savings", desc: "Up to 70% off new products" },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    desc: "Dedicated specialist team",
  },
];

export default async function HomePage() {
  const [products, categories] = await Promise.all([
    getFeaturedProducts(8),
    getCategories(),
  ]);

  return (
    <div>
      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hero.png" alt="Hero" className="w-full block rounded-2xl" />
      </section>

      {/* Feature Badges */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center shrink-0">
                  <Icon size={20} className="text-indigo-600" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-gray-900">{title}</p>
                  <p className="text-xs text-gray-400">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Shop by Category
            </h2>
            <Link
              href="/products"
              className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat}
                href={`/products?category=${encodeURIComponent(cat)}`}
                className="group bg-white border border-gray-100 rounded-2xl p-6 text-center hover:border-indigo-200 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="w-12 h-12 bg-indigo-50 rounded-xl mx-auto mb-3 flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                  <span className="text-2xl">
                    {cat === "Кошки"
                      ? "🐱"
                      : cat === "Собаки"
                        ? "🐶"
                        : cat === "Птицы"
                          ? "🐦"
                          : cat === "Грызуны"
                            ? "🐹"
                            : cat === "Аквариумистика"
                              ? "🐠"
                              : "🐾"}
                  </span>
                </div>
                <p className="font-semibold text-sm text-gray-900 group-hover:text-indigo-600 transition-colors">
                  {cat}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">New Products</h2>
            <p className="text-sm text-gray-400 mt-1">
              The latest arrivals in our store
            </p>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
          >
            See All <ArrowRight size={14} />
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
            <div className="text-5xl mb-4">🛍️</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No products yet
            </h3>
            <p className="text-gray-400 text-sm">
              Add products in your Supabase dashboard to see them here.
            </p>
          </div>
        )}
      </section>

      {/* Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="bg-linear-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-indigo-200 text-sm font-semibold mb-1 uppercase tracking-wide">
              Limited Time Offer
            </p>
            <h3 className="text-2xl md:text-3xl font-bold mb-2">
              Up to 70% Off Selected Items
            </h3>
            <p className="text-indigo-200">
              Don&apos;t miss out — while stocks last.
            </p>
          </div>
          <Link
            href="/products"
            className="shrink-0 bg-white text-indigo-700 font-bold px-6 py-3 rounded-xl hover:bg-indigo-50 transition-colors flex items-center gap-2"
          >
            Shop Deals <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
