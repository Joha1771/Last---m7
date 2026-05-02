export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
      <div className="aspect-square bg-gray-100" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-100 rounded-lg w-3/4" />
        <div className="h-3 bg-gray-100 rounded-lg w-1/2" />
        <div className="flex items-center justify-between">
          <div className="h-5 bg-gray-100 rounded-lg w-16" />
          <div className="h-8 bg-gray-100 rounded-xl w-16" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="grid md:grid-cols-2 gap-12 animate-pulse">
      <div className="aspect-square bg-gray-100 rounded-2xl" />
      <div className="space-y-6">
        <div className="h-8 bg-gray-100 rounded-lg w-3/4" />
        <div className="h-5 bg-gray-100 rounded-lg w-1/4" />
        <div className="space-y-2">
          <div className="h-4 bg-gray-100 rounded-lg" />
          <div className="h-4 bg-gray-100 rounded-lg w-5/6" />
          <div className="h-4 bg-gray-100 rounded-lg w-4/6" />
        </div>
        <div className="h-12 bg-gray-100 rounded-xl" />
      </div>
    </div>
  );
}
