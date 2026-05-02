import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductById, getProducts } from "@/lib/services/products";
import AddToCartButton from "./AddToCartButton";
import ProductCard from "@/components/ProductCard";
import { Star, ArrowLeft, Shield, Truck, RotateCcw } from "lucide-react";

export const revalidate = 60;

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      images: [product.image_url],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) notFound();

  const related = await getProducts(product.category);
  const relatedProducts = related
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-400 mb-8 flex items-center gap-2">
        <Link href="/" className="hover:text-indigo-600 transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link
          href="/products"
          className="hover:text-indigo-600 transition-colors"
        >
          Products
        </Link>
        {product.category && (
          <>
            <span>/</span>
            <Link
              href={`/products?category=${product.category}`}
              className="hover:text-indigo-600 transition-colors"
            >
              {product.category}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="text-gray-700 font-medium truncate max-w-xs">
          {product.name}
        </span>
      </nav>

      {/* Product Grid */}
      <div className="grid md:grid-cols-2 gap-10 lg:gap-16 mb-16">
        {/* Image */}
        <div className="relative aspect-square rounded-3xl overflow-hidden bg-white border border-gray-100">
          <Image
            src={
              product.image_url ||
              "https://via.placeholder.com/600x600?text=Product"
            }
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
          {product.category && (
            <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-xs font-semibold text-indigo-600 px-3 py-1.5 rounded-full shadow-sm">
              {product.category}
            </span>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-indigo-600 transition-colors mb-4"
          >
            <ArrowLeft size={14} /> Back to Products
          </Link>

          <h1 className="text-3xl font-extrabold text-gray-900 leading-snug mb-3">
            {product.name}
          </h1>

          {/* Stars */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  size={16}
                  className={
                    i <= 4
                      ? "fill-amber-400 text-amber-400"
                      : "fill-gray-200 text-gray-200"
                  }
                />
              ))}
            </div>
            <span className="text-sm text-gray-400">(4 reviews)</span>
          </div>

          {/* Price */}
          <div className="mb-6">
            <span className="text-4xl font-extrabold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            {product.old_price && (
              <span className="ml-3 text-lg text-gray-400 line-through">
                ${product.old_price.toFixed(2)}
              </span>
            )}
            {product.discount > 0 && (
              <span className="ml-2 bg-green-50 text-green-600 text-sm font-semibold px-2 py-0.5 rounded-lg">
                Save {product.discount}%
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-gray-600 leading-relaxed mb-8 text-sm">
            {product.description}
          </p>

          {/* Add to Cart */}
          <AddToCartButton product={product} />

          {/* Guarantees */}
          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-gray-100 pt-6">
            {[
              { icon: Truck, label: "Free Shipping", sub: "Orders over $99" },
              { icon: Shield, label: "Warranty", sub: "3 years on-site" },
              { icon: RotateCcw, label: "Easy Returns", sub: "30-day policy" },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="text-center">
                <Icon size={20} className="text-indigo-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-gray-900">{label}</p>
                <p className="text-xs text-gray-400">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Related Products
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
