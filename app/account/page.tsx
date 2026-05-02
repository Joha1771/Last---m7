import { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getUserOrders } from "@/lib/services/orders";
import { Package, User } from "lucide-react";
import Link from "next/link";
import SignOutButton from "./SignOutButton";

export const metadata: Metadata = { title: "My Account" };

export default async function AccountPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth/login");

  const orders = await getUserOrders();

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-50 text-yellow-700",
    processing: "bg-blue-50 text-blue-700",
    shipped: "bg-indigo-50 text-indigo-700",
    delivered: "bg-green-50 text-green-700",
    cancelled: "bg-red-50 text-red-700",
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">My Account</h1>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center mb-4">
              <User size={28} className="text-indigo-600" />
            </div>
            <h2 className="font-bold text-gray-900 text-lg">
              {user.user_metadata?.full_name ?? "Customer"}
            </h2>
            <p className="text-sm text-gray-400 mb-6">{user.email}</p>
            <div className="space-y-2">
              <Link
                href="/products"
                className="block text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors"
              >
                Continue Shopping
              </Link>
              <SignOutButton />
            </div>
          </div>
        </div>

        {/* Orders */}
        <div className="md:col-span-2">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-6">
              <Package size={20} className="text-indigo-600" />
              <h2 className="font-bold text-gray-900 text-lg">Order History</h2>
            </div>

            {orders.length === 0 ? (
              <div className="text-center py-12">
                <Package size={48} className="text-gray-200 mx-auto mb-3" />
                <p className="text-gray-400 text-sm">No orders yet.</p>
                <Link
                  href="/products"
                  className="mt-3 inline-block text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  Start Shopping →
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="border border-gray-100 rounded-xl p-4"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="font-semibold text-sm text-gray-900">
                          Order #{order.id.slice(0, 8).toUpperCase()}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">
                          {new Date(order.created_at).toLocaleDateString(
                            "en-AU",
                            {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            },
                          )}
                        </p>
                      </div>
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${
                          statusColors[order.status] ??
                          "bg-gray-50 text-gray-600"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-gray-400">
                        {order.items_count ?? 0} item(s)
                      </p>
                      <p className="font-bold text-gray-900">
                        ${order.total.toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
