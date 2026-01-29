"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { useAuth } from "@/contexts/AuthContext"
import { useLanguage } from "@/contexts/LanguageContext"
import LanguageSwitcher from "@/components/ui/LanguageSwitcher"
import AuthModal from "@/components/auth/AuthModal"
import {
  Menu,
  X,
  User,
  LogOut,
  ShoppingBag,
  Bell,
  ChevronDown,
  Settings,
  Heart,
  List,
  Users,
  HelpCircle,
} from "lucide-react"

export default function Header() {
  const { user, logout } = useAuth()
  const { t } = useLanguage()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [authMode, setAuthMode] = useState<"login" | "signup">("login")
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false)
  const [notifications] = useState([
    { id: 1, message: "Sarah added a new item to her wishlist", time: "2 min ago", unread: true },
    { id: 2, message: "Your friend John's birthday is tomorrow", time: "1 hour ago", unread: true },
    { id: 3, message: "New products added to Our Market", time: "3 hours ago", unread: false },
  ])
  const [isNotificationOpen, setIsNotificationOpen] = useState(false)

  const profileDropdownRef = useRef<HTMLDivElement>(null)
  const notificationDropdownRef = useRef<HTMLDivElement>(null)

  const handleAuthClick = (mode: "login" | "signup") => {
    setAuthMode(mode)
    setIsAuthModalOpen(true)
  }

  const unreadCount = notifications.filter((n) => n.unread).length

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target as Node)) {
        setIsProfileDropdownOpen(false)
      }
      if (notificationDropdownRef.current && !notificationDropdownRef.current.contains(event.target as Node)) {
        setIsNotificationOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <>
      <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <img src="/LogoOrg.png" alt="Norophilia Logo" className="h-20 w-auto object-contain" />
            </Link>

            {/* Center Navigation - Our Market (accessible to all users) */}
            <nav className="hidden md:block">
              <Link
                href="/market"
                className="text-gray-700 hover:text-primary-dark transition-colors flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-gray-50"
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="font-medium">Our Market</span>
              </Link>
            </nav>

            {/* Right side */}
            <div className="flex items-center space-x-4">
              {!user && <LanguageSwitcher />}

              {user ? (
                <div className="flex items-center space-x-4">
                  {/* Notifications */}
                  <div className="relative" ref={notificationDropdownRef}>
                    <button
                      onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                      className="relative p-2 text-gray-700 hover:text-primary-dark hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      <Bell className="w-5 h-5" />
                      {unreadCount > 0 && (
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                          {unreadCount}
                        </span>
                      )}
                    </button>

                    {/* Notifications Dropdown */}
                    {isNotificationOpen && (
                      <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                        <div className="px-4 py-2 border-b border-gray-100">
                          <h3 className="font-semibold text-gray-900">Notifications</h3>
                        </div>
                        <div className="max-h-64 overflow-y-auto">
                          {notifications.map((notification) => (
                            <div
                              key={notification.id}
                              className={`px-4 py-3 hover:bg-gray-50 transition-colors ${
                                notification.unread ? "bg-blue-50" : ""
                              }`}
                            >
                              <p className="text-sm text-gray-900 mb-1">{notification.message}</p>
                              <p className="text-xs text-gray-500">{notification.time}</p>
                            </div>
                          ))}
                        </div>
                        <div className="px-4 py-2 border-t border-gray-100">
                          <button className="text-sm text-primary-dark hover:underline">View all notifications</button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* User Profile Dropdown */}
                  <div className="relative" ref={profileDropdownRef}>
                    <button
                      onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                      className="flex items-center space-x-2 p-2 text-gray-700 hover:text-primary-dark hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      <div className="w-8 h-8 bg-primary-light rounded-full flex items-center justify-center">
                        <span className="text-white font-medium text-sm">{user.name?.charAt(0).toUpperCase()}</span>
                      </div>
                      <span className="hidden sm:inline font-medium">{user.name}</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>

                    {/* Profile Dropdown Menu */}
                    {isProfileDropdownOpen && (
                      <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                        {/* User Info Header */}
                        <div className="px-4 py-3 border-b border-gray-100">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-primary-light rounded-full flex items-center justify-center">
                              <span className="text-white font-medium">{user.name?.charAt(0).toUpperCase()}</span>
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{user.name}</p>
                              <p className="text-sm text-gray-500">{user.email}</p>
                            </div>
                          </div>
                        </div>

                        {/* Menu Items */}
                        <div className="py-2">
                          <Link
                            href="/profile"
                            className="flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                            onClick={() => setIsProfileDropdownOpen(false)}
                          >
                            <User className="w-4 h-4" />
                            <span>My Profile</span>
                          </Link>

                          <Link
                            href="/lists"
                            className="flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                            onClick={() => setIsProfileDropdownOpen(false)}
                          >
                            <List className="w-4 h-4" />
                            <span>My Wishlists</span>
                          </Link>

                          <Link
                            href="/wishlist"
                            className="flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                            onClick={() => setIsProfileDropdownOpen(false)}
                          >
                            <Heart className="w-4 h-4" />
                            <span>Saved Items</span>
                          </Link>

                          <Link
                            href="/friends"
                            className="flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                            onClick={() => setIsProfileDropdownOpen(false)}
                          >
                            <Users className="w-4 h-4" />
                            <span>My Friends</span>
                          </Link>

                          <div className="border-t border-gray-100 my-2"></div>

                          <Link
                            href="/settings"
                            className="flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                            onClick={() => setIsProfileDropdownOpen(false)}
                          >
                            <Settings className="w-4 h-4" />
                            <span>Settings</span>
                          </Link>

                          <div className="px-4 py-2">
                            <LanguageSwitcher />
                          </div>

                          <Link
                            href="/help"
                            className="flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                            onClick={() => setIsProfileDropdownOpen(false)}
                          >
                            <HelpCircle className="w-4 h-4" />
                            <span>Help & Support</span>
                          </Link>

                          <div className="border-t border-gray-100 my-2"></div>

                          <button
                            onClick={() => {
                              logout()
                              setIsProfileDropdownOpen(false)
                            }}
                            className="w-full flex items-center space-x-3 px-4 py-2 text-red-600 hover:bg-red-50 transition-colors"
                          >
                            <LogOut className="w-4 h-4" />
                            <span>Sign Out</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="hidden md:flex items-center space-x-4">
                  <button
                    onClick={() => handleAuthClick("login")}
                    className="text-gray-700 hover:text-primary-dark transition-colors"
                  >
                    {t("common.login")}
                  </button>
                  <button onClick={() => handleAuthClick("signup")} className="btn-primary">
                    {t("common.signup")}
                  </button>
                </div>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 rounded-md text-gray-700 hover:text-primary-dark hover:bg-gray-100 transition-colors"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-100">
              <div className="flex flex-col space-y-4">
                {/* Our Market - accessible to all users */}
                <Link
                  href="/market"
                  className="text-gray-700 hover:text-primary-dark transition-colors flex items-center space-x-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Our Market</span>
                </Link>

                {!user && (
                  <>
                    <Link href="/about" className="text-gray-700 hover:text-primary-dark transition-colors">
                      {t("nav.about")}
                    </Link>
                    <Link href="/contact" className="text-gray-700 hover:text-primary-dark transition-colors">
                      {t("nav.contact")}
                    </Link>
                    <div className="flex flex-col space-y-2 pt-4 border-t border-gray-100">
                      <button
                        onClick={() => handleAuthClick("login")}
                        className="text-left text-gray-700 hover:text-primary-dark transition-colors"
                      >
                        {t("common.login")}
                      </button>
                      <button onClick={() => handleAuthClick("signup")} className="btn-primary text-left">
                        {t("common.signup")}
                      </button>
                    </div>
                  </>
                )}

                {user && (
                  <>
                    <Link href="/profile" className="text-gray-700 hover:text-primary-dark transition-colors">
                      My Profile
                    </Link>
                    <Link href="/lists" className="text-gray-700 hover:text-primary-dark transition-colors">
                      My Wishlists
                    </Link>
                    <Link href="/friends" className="text-gray-700 hover:text-primary-dark transition-colors">
                      My Friends
                    </Link>
                    <Link href="/settings" className="text-gray-700 hover:text-primary-dark transition-colors">
                      Settings
                    </Link>
                    <button onClick={logout} className="text-left text-red-600 hover:text-red-700 transition-colors">
                      Sign Out
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        mode={authMode}
        onModeChange={setAuthMode}
      />
    </>
  )
}
