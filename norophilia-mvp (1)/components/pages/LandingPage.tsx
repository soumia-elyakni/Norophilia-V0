"use client"

import { useState } from "react"
import { useLanguage } from "@/contexts/LanguageContext"
import AuthModal from "@/components/auth/AuthModal"
import { Gift, Users, Heart, Star, ArrowRight, Play, ShoppingBag, List,
UserPlus, Palette, Share2 } from "lucide-react"
import Link from "next/link";

export default function LandingPage() {
  const { t } = useLanguage()
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [authMode, setAuthMode] = useState<"login" | "signup">("signup")

  const handleGetStarted = () => {
    setAuthMode("signup")
    setIsAuthModalOpen(true)
  }

  return (
    <>
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-secondary-cream via-secondary-off-white to-primary-light py-20 lg:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="text-center lg:text-left">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-playfair font-bold text-primary-dark mb-6 leading-tight">
                  {t("landing.hero.title")}
                </h1>
                <p className="text-lg text-gray-600 mb-8 max-w-2xl">{t("landing.hero.subtitle")}</p>
                <button
                  onClick={handleGetStarted}
                  className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2 group"
                >
                  <span>{t("landing.hero.cta")}</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              <div className="relative">
                <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                  <div className="space-y-6">
                    {/* Wishlist Section */}
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-10 h-10 bg-primary-light rounded-full flex items-center justify-center">
                        <List className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-primary-dark">My Wishlist</h3>
                        <p className="text-sm text-gray-500">12 items</p>
                      </div>
                    </div>

                    {/* Wishlist Items */}
                    <div className="space-y-2 mb-6">
                      <div className="bg-gray-50 rounded-lg p-3 flex items-center justify-between">
                        <span className="text-sm">Wish List</span>
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3 flex items-center justify-between">
                        <span className="text-sm">Hobbies</span>
                        <Palette className="w-4 h-4 text-purple-400" />
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3 flex items-center justify-between">
                        <span className="text-sm">A gift in the way</span>
                        <Gift className="w-4 h-4 text-green-400" />
                      </div>
                    </div>

                    {/* Friends Section */}
                    <div className="border-t pt-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <UserPlus className="w-4 h-4 text-primary-brown" />
                          <span className="text-sm font-medium text-primary-dark">Friends</span>
                        </div>
                        <span className="text-xs text-gray-500">8 connected</span>
                      </div>
                      <div className="flex -space-x-2">
                        {[1, 2, 3, 4].map((i) => (
                          <div
                            key={i}
                            className="w-8 h-8 bg-gradient-to-br from-primary-light to-primary-brown rounded-full border-2 border-white flex items-center justify-center"
                          >
                            <span className="text-xs text-white font-medium">{String.fromCharCode(64 + i)}</span>
                          </div>
                        ))}
                        <div className="w-8 h-8 bg-gray-200 rounded-full border-2 border-white flex items-center justify-center">
                          <span className="text-xs text-gray-500">+4</span>
                        </div>
                      </div>
                    </div>

                    {/* Sharing Section */}
                    <div className="border-t pt-4">
                      <div className="flex items-center space-x-2 mb-2">
                        <Share2 className="w-4 h-4 text-secondary-navy" />
                        <span className="text-sm font-medium text-primary-dark">Recent Shares</span>
                      </div>
                      <div className="text-xs text-gray-500">Shared "Birthday Wishlist" with 3 friends</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-primary-dark mb-4">
              {t("landing.howItWorks.title")}
            </h2>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">{t("landing.howItWorks.subtitle")}</p>

            {/* Video Placeholder */}
            <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl aspect-video max-w-4xl mx-auto flex items-center justify-center group cursor-pointer hover:shadow-lg transition-shadow">
              <div className="text-center">
                <div className="w-20 h-20 bg-primary-dark rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 text-white ml-1" />
                </div>
                <p className="text-gray-600 font-medium">Watch How Norophilia Works</p>
                <p className="text-sm text-gray-500 mt-1">2:30 minutes</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-secondary-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-primary-dark mb-4">
                {t("landing.features.title")}
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Discover how Norophilia makes gift-giving meaningful and effortless
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center group">
                <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Gift className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-primary-dark mb-4">{t("landing.features.wishlist.title")}</h3>
                <p className="text-gray-600">{t("landing.features.wishlist.description")}</p>
              </div>

              <div className="text-center group">
                <div className="w-16 h-16 bg-primary-brown rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-primary-dark mb-4">{t("landing.features.friends.title")}</h3>
                <p className="text-gray-600">{t("landing.features.friends.description")}</p>
              </div>

              <div className="text-center group">
                <div className="w-16 h-16 bg-secondary-navy rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-primary-dark mb-4">{t("landing.features.discover.title")}</h3>
                <p className="text-gray-600">{t("landing.features.discover.description")}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="group">
                <div className="text-4xl sm:text-5xl font-bold text-primary-dark mb-2 group-hover:scale-110 transition-transform">
                  10K+
                </div>
                <div className="text-gray-600 font-medium">Happy Users</div>
              </div>
              <div className="group">
                <div className="text-4xl sm:text-5xl font-bold text-primary-brown mb-2 group-hover:scale-110 transition-transform">
                  50K+
                </div>
                <div className="text-gray-600 font-medium">Wishes Shared</div>
              </div>
              <div className="group">
                <div className="text-4xl sm:text-5xl font-bold text-secondary-navy mb-2 group-hover:scale-110 transition-transform">
                  25K+
                </div>
                <div className="text-gray-600 font-medium">Perfect Gifts</div>
              </div>
            </div>
          </div>
        </section>

        {/* Visit Our Shop Section */}
        <section className="py-20 bg-gradient-to-br from-primary-dark to-secondary-navy">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="mb-8">
              <div className="w-20 h-20 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingBag className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-white mb-6">
                {t("landing.shop.title")}
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">{t("landing.shop.subtitle")}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              {[
                 { name: "Gift Decoration", icon: "🎀" },
                 { name: "Personalised Vintage & Books", icon: "📚" },
                 { name: "Social Games & Ambiance", icon: "🕹️" },
                 { name: "Themed Gift Boxes", icon: "🎁" },
                 { name: "Create Your Own Gift Box", icon: "🧩" },
                 { name: "Digital Delights", icon: "🌐" },
              ].map((category, index) => (
                <div key={index} className="bg-white bg-opacity-10 rounded-lg p-6 backdrop-blur-sm">
                  <div className="text-3xl mb-3">{category.icon}</div>
                  <h3 className="text-white font-medium">{category.name}</h3>
                </div>
              ))}
            </div>

        <Link href="/market" className="hover:underline">
            <button
              onClick={handleGetStarted}
              className="bg-primary-light text-primary-dark px-8 py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-colors inline-flex items-center space-x-2 group"
            >

               
                    <span>{t("landing.shop.cta")}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
        </Link>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-secondary-off-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-primary-dark mb-4">
                What Our Users Say
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "Marie Dubois",
                  role: "Happy User",
                  content:
                    "Norophilia has transformed how I give gifts. Now I always know exactly what my friends want!",
                  avatar: "M",
                },
                {
                  name: "Ahmed Hassan",
                  role: "Gift Enthusiast",
                  content: "The wishlist feature is amazing. My family finally knows what to get me for my birthday!",
                  avatar: "A",
                },
                {
                  name: "Sofia Rodriguez",
                  role: "Frequent Giver",
                  content:
                    "I love how easy it is to discover what my friends are passionate about. Gift-giving is now a joy!",
                  avatar: "S",
                },
              ].map((testimonial, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center mr-4">
                      <span className="text-white font-semibold">{testimonial.avatar}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary-dark">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">"{testimonial.content}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary-dark">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-white mb-6">Ready to Start Sharing?</h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of users who are already creating meaningful gift experiences
            </p>
                 <button
                  onClick={handleGetStarted}
                  className="btn-primary bg-primary-light text-lg  text-primary-dark px-8 py-4 inline-flex items-center space-x-2 group"
                >
                  <span>{t("landing.hero.cta")}</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
          </div>
        </section>
      </div>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        mode={authMode}
        onModeChange={setAuthMode}
      />
    </>
  )
}
