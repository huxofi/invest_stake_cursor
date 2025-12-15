import Link from "next/link";
import { Apple, Smartphone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Invest</h3>
            <p className="text-sm text-gray-400 mb-4">
              Invest in Dubai and Saudi Arabia real estate with confidence.
            </p>
            <div className="flex space-x-4">
              <button
                className="flex items-center space-x-2 px-4 py-2 bg-white text-[#0f172a] rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Download on App Store"
              >
                <Apple className="w-5 h-5" />
                <span className="text-xs font-medium">App Store</span>
              </button>
              <button
                className="flex items-center space-x-2 px-4 py-2 bg-white text-[#0f172a] rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Get it on Google Play"
              >
                <Smartphone className="w-5 h-5" />
                <span className="text-xs font-medium">Google Play</span>
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/properties"
                  className="hover:text-white transition-colors"
                >
                  Properties
                </Link>
              </li>
              <li>
                <Link
                  href="/saudi-arabia"
                  className="hover:text-white transition-colors"
                >
                  Saudi Arabia
                </Link>
              </li>
              <li>
                <Link
                  href="/stakeone"
                  className="hover:text-white transition-colors"
                >
                  StakeOne
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link
                  href="/tiers-and-rewards"
                  className="hover:text-white transition-colors"
                >
                  Tiers & Rewards
                </Link>
              </li>
              <li>
                <Link
                  href="/golden-visa"
                  className="hover:text-white transition-colors"
                >
                  Golden Visa
                </Link>
              </li>
              <li>
                <Link
                  href="/retirement-visa"
                  className="hover:text-white transition-colors"
                >
                  Retirement Visa
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Regulatory Info
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Regulatory Warning */}
        <div className="border-t border-gray-800 pt-8 mt-8">
          <p className="text-xs text-gray-500 mb-4">
            <strong className="text-gray-400">Regulatory Notice:</strong>{" "}
            Investing in real estate involves risk. Past performance is not
            indicative of future results. This platform is regulated by DFSA
            (Dubai Financial Services Authority) and CMA (Capital Market
            Authority). Please read all documentation carefully before
            investing.
          </p>
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Invest. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

