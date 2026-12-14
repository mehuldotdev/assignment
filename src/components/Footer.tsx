import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#022B5E] text-white mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {/* Column 1: Filters */}
          <div>
            <h3 className="text-base font-bold mb-3">Filters</h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link
                  href="/"
                  className="hover:text-white transition-colors"
                >
                  All
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=electronics"
                  className="hover:text-white transition-colors"
                >
                  Electronics
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=clothing"
                  className="hover:text-white transition-colors"
                >
                  Clothing
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=home"
                  className="hover:text-white transition-colors"
                >
                  Home
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: About Us */}
          <div>
            <h3 className="text-base font-bold mb-3">About Us</h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/cart"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Follow Us */}
          <div>
            <h3 className="text-base font-bold mb-3">Follow Us</h3>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Follow us on Facebook"
                className="w-8 h-8 rounded-full bg-[#1565C0] hover:bg-[#1976D2] flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4 text-white" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Follow us on Twitter"
                className="w-8 h-8 rounded-full bg-[#1565C0] hover:bg-[#1976D2] flex items-center justify-center transition-colors"
              >
                <Twitter className="w-4 h-4 text-white" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Follow us on Instagram"
                className="w-8 h-8 rounded-full bg-[#1565C0] hover:bg-[#1976D2] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 text-xs text-white/75">
          © 2024 Whatbytes. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
