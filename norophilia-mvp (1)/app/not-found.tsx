"use client"

import Link from "next/link"
import { useLanguage } from "@/contexts/LanguageContext"
import { useAuth } from "@/contexts/AuthContext"
import { Home, ArrowLeft, Gift, ShoppingBag, Search, Users, List } from "lucide-react"

export default function NotFound() {
  const { t } = useLanguage()
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-cream to-primary-light flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        {/* Logo */}
        <div className="mb-8">
          <Link href="/" className="inline-block">
            <img src="/LogoOrg.png" alt="Norophilia Logo" className="h-16 w-auto mx-auto mb-6" />
          </Link>
        </div>

        {/* 404 Illustration */}
        <div className="mb-8">
          <div className="relative">
            <h1 className="text-8xl sm:text-9xl font-playfair font-bold text-primary-dark opacity-20 mb-4">404</h1>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 bg-primary-dark rounded-full flex items-center justify-center">
                <Gift className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>

          <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-primary-dark mb-4">Oops! Page Not Found</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-lg mx-auto">
            It looks like the page you're looking for has wandered off. Maybe it's out shopping for the perfect gift?
            Let's help you find your way back.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <Link
            href="/"
            className="flex items-center justify-center space-x-3 bg-primary-dark text-white px-6 py-4 rounded-xl hover:bg-opacity-90 transition-all duration-200 group"
          >
            <Home className="w-5 h-5" />
            <span className="font-medium">Go Home</span>
          </Link>

          <Link
            href="/market"
            className="flex items-center justify-center space-x-3 bg-white text-primary-dark px-6 py-4 rounded-xl border-2 border-primary-dark hover:bg-primary-dark hover:text-white transition-all duration-200 group"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="font-medium">Browse Market</span>
          </Link>
        </div>

        {/* Go Back Button */}
        <div className="mb-8">
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center space-x-2 text-primary-brown hover:text-primary-dark transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go Back to Previous Page</span>
          </button>
        </div>

        {/* Helpful Links */}
        <div className="bg-white bg-opacity-60 backdrop-blur-sm rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-primary-dark mb-4">Looking for something specific?</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {user ? (
              <>
                <Link
                  href="/lists"
                  className="flex flex-col items-center space-y-2 p-3 rounded-lg hover:bg-white hover:bg-opacity-80 transition-colors group"
                >
                  <List className="w-6 h-6 text-primary-brown group-hover:text-primary-dark transition-colors" />
                  <span className="text-sm font-medium text-gray-700 group-hover:text-primary-dark">My Lists</span>
                </Link>

                <Link
                  href="/friends"
                  className="flex flex-col items-center space-y-2 p-3 rounded-lg hover:bg-white hover:bg-opacity-80 transition-colors group"
                >
                  <Users className="w-6 h-6 text-primary-brown group-hover:text-primary-dark transition-colors" />
                  <span className="text-sm font-medium text-gray-700 group-hover:text-primary-dark">Friends</span>
                </Link>

                <Link
                  href="/profile"
                  className="flex flex-col items-center space-y-2 p-3 rounded-lg hover:bg-white hover:bg-opacity-80 transition-colors group"
                >
                  <div className="w-6 h-6 bg-primary-brown rounded-full flex items-center justify-center group-hover:bg-primary-dark transition-colors">
                    <span className="text-white text-xs font-medium">{user.name?.charAt(0).toUpperCase()}</span>
                  </div>
                  <span className="text-sm font-medium text-gray-700 group-hover:text-primary-dark">Profile</span>
                </Link>

                <Link
                  href="/market"
                  className="flex flex-col items-center space-y-2 p-3 rounded-lg hover:bg-white hover:bg-opacity-80 transition-colors group"
                >
                  <Search className="w-6 h-6 text-primary-brown group-hover:text-primary-dark transition-colors" />
                  <span className="text-sm font-medium text-gray-700 group-hover:text-primary-dark">Search</span>
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/about"
                  className="flex flex-col items-center space-y-2 p-3 rounded-lg hover:bg-white hover:bg-opacity-80 transition-colors group"
                >
                  <Gift className="w-6 h-6 text-primary-brown group-hover:text-primary-dark transition-colors" />
                  <span className="text-sm font-medium text-gray-700 group-hover:text-primary-dark">About Us</span>
                </Link>

                <Link
                  href="/contact"
                  className="flex flex-col items-center space-y-2 p-3 rounded-lg hover:bg-white hover:bg-opacity-80 transition-colors group"
                >
                  <Users className="w-6 h-6 text-primary-brown group-hover:text-primary-dark transition-colors" />
                  <span className="text-sm font-medium text-gray-700 group-hover:text-primary-dark">Contact</span>
                </Link>

                <Link
                  href="/market"
                  className="flex flex-col items-center space-y-2 p-3 rounded-lg hover:bg-white hover:bg-opacity-80 transition-colors group"
                >
                  <ShoppingBag className="w-6 h-6 text-primary-brown group-hover:text-primary-dark transition-colors" />
                  <span className="text-sm font-medium text-gray-700 group-hover:text-primary-dark">Market</span>
                </Link>

                <div className="flex flex-col items-center space-y-2 p-3 rounded-lg hover:bg-white hover:bg-opacity-80 transition-colors group">
                  <Search className="w-6 h-6 text-primary-brown group-hover:text-primary-dark transition-colors" />
                  <span className="text-sm font-medium text-gray-700 group-hover:text-primary-dark">Help</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Footer Message */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Still can't find what you're looking for?
            <Link href="/contact" className="text-primary-dark hover:underline ml-1">
              Contact our support team
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
