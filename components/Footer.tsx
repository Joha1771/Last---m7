import Link from "next/link";
import { Globe, LinkIcon, Send, Mail, Phone, MapPin } from "lucide-react";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Newsletter */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-white text-xl font-bold mb-1">
                Sign Up To Our Newsletter
              </h3>
              <p className="text-sm text-gray-400">
                Be the first to hear about the latest offers.
              </p>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">T</span>
              </div>
              <span className="font-bold text-xl text-white">TechStore</span>
            </Link>
            <p className="text-sm text-gray-400 mb-4 leading-relaxed">
              Your one-stop shop for premium technology products. Quality
              guaranteed, fast delivery.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-indigo-600 transition-colors"
              >
                <Globe size={14} />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-indigo-600 transition-colors"
              >
                <LinkIcon size={14} />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-indigo-600 transition-colors"
              >
                <Send size={14} />
              </a>
            </div>
          </div>

          {/* Information */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">
              Information
            </h4>
            <ul className="space-y-2">
              {["About Us", "Privacy Policy", "Terms", "Contact Us"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Products</h4>
            <ul className="space-y-2">
              {[
                "Laptops",
                "Desktop PCs",
                "Networking",
                "PC Parts",
                "Printers",
                "Repairs",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="/products"
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Account</h4>
            <ul className="space-y-2">
              {[
                { label: "My Account", href: "/account" },
                { label: "Orders", href: "/account" },
                { label: "Cart", href: "/cart" },
                { label: "Sign In", href: "/auth/login" },
                { label: "Register", href: "/auth/register" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-gray-400">
                <MapPin size={14} className="mt-0.5 shrink-0 text-indigo-400" />
                1234 Street Address, City, 1234
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Phone size={14} className="shrink-0 text-indigo-400" />
                (00) 1234 5678
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Mail size={14} className="shrink-0 text-indigo-400" />
                shop@email.com
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} TechStore. All rights reserved.
          </p>
          <p className="text-xs text-gray-500">
            Secure payments with SSL encryption
          </p>
        </div>
      </div>
    </footer>
  );
}
