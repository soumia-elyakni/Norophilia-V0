"use client"

import { useLanguage } from "@/contexts/LanguageContext"
import { Facebook, Twitter, Instagram, Mail } from "lucide-react"
import Link from "next/link"

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-secondary-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
                      <Link href="/" className="flex items-center">
              <img src="/LogoWhite.png" alt="Norophilia Logo" className="h-14 w-auto object-contain" />
            </Link>
           {/* <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary-light rounded-lg flex items-center justify-center">
                <span className="text-secondary-black font-bold text-sm">N</span>
              </div>
              <span className="font-cinzel text-xl font-bold">Norophilia</span>
            </div> */ }
            <p className="text-gray-300 mb-6 max-w-md">
              Share your wishes and discover perfect gifts with friends and family. Create meaningful connections
              through thoughtful giving.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/norophilia.nph" className="text-gray-400 hover:text-primary-light transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.tiktok.com/@norophilia.nph?_t=8gzyhHtQsKL&_r=1" className="text-gray-400 hover:text-primary-light transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/norophilia.nph" className="text-gray-400 hover:text-primary-light transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="mailto:norophilia.nph@gmail.com" className="text-gray-400 hover:text-primary-light transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="/about" className="text-gray-300 hover:text-primary-light transition-colors">
                  {t("nav.about")}
                </a>
              </li>
              <li>
                <a href="/contact" className="text-gray-300 hover:text-primary-light transition-colors">
                  {t("nav.contact")}
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-primary-light transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-primary-light transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-primary-light transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-primary-light transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="/contact" className="text-gray-300 hover:text-primary-light transition-colors">
                  Contact Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">{t("footer.madeWith")} • © 2024 Norophilia. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
