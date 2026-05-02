import Link from "next/link";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <AlertCircle size={64} className="text-indigo-200 mx-auto mb-6" />
      <h1 className="text-4xl font-extrabold text-gray-900 mb-3">404</h1>
      <p className="text-lg text-gray-600 mb-2">Page not found</p>
      <p className="text-gray-400 text-sm mb-8">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-indigo-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-indigo-700 transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}
