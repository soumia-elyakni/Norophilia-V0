"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { useLanguage } from "@/contexts/LanguageContext"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { useRouter } from "next/navigation"
import {
  Camera,
  Edit,
  Eye,
  EyeOff,
  MapPin,
  Phone,
  Calendar,
  Cake,
  Gift,
  Heart,
  List,
  Activity,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react"

export default function ProfilePage() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const router = useRouter()
  const [showContactInfo, setShowContactInfo] = useState(false)

  // Redirect if not logged in
  // if (!user) {
  //   router.push("/")
  //   return null
  // }

  useEffect(() => {
    if (!user) {
      router.push("/")
    }
  }, [user, router])
  
  if (!user) {
    return null // ou loader
  }

  // Mock user data
  const userProfile = {
    ...user,
    bio: "Gift enthusiast who loves finding the perfect presents for friends and family. Always on the lookout for unique and meaningful items that bring joy to others.",
    coverPhoto: "/placeholder.svg?height=300&width=800&text=Cover+Photo",
    profilePhoto: "/placeholder.svg?height=200&width=200&text=Profile+Photo",
    phone: "+1 (555) 123-4567",
    address: "123 Main Street, San Francisco, CA 94102",
    joinDate: "January 2024",
    Birthday : "03 July 1997",
    socialAccounts: [
      { platform: "Facebook", icon: Facebook, url: "https://facebook.com/johndoe", username: "@johndoe" },
      { platform: "Twitter", icon: Twitter, url: "https://twitter.com/johndoe", username: "@johndoe" },
      { platform: "Instagram", icon: Instagram, url: "https://instagram.com/johndoe", username: "@johndoe" },
      { platform: "LinkedIn", icon: Linkedin, url: "https://linkedin.com/in/johndoe", username: "John Doe" },
    ],
    wishlistItems: [
      { id: 1, name: "Vintage Leather Journal", category: "Books", dateAdded: "2 days ago" },
      { id: 2, name: "Aromatherapy Candle Set", category: "Ambiance", dateAdded: "1 week ago" },
      { id: 3, name: "Handmade Ceramic Mug", category: "Handmade", dateAdded: "2 weeks ago" },
    ],
    preferences: [
      { id: 1, category: "Colors", items: ["Blue", "Green", "Purple"] },
      { id: 2, category: "Books", items: ["Mystery", "Science Fiction", "Biography"] },
      { id: 3, category: "Activities", items: ["Reading", "Hiking", "Photography"] },
    ],
    recentActivity: [
      {
        type: "gift_received",
        message: "Received a gift from Sarah",
        counterpart: "Sarah Johnson",
        time: "2 days ago",
        icon: Gift,
      },
      {
        type: "gift_sent",
        message: "Sent a gift to Michael",
        counterpart: "Michael Chen",
        time: "1 week ago",
        icon: Gift,
      },
      {
        type: "wishlist_updated",
        message: "Added new item to wishlist",
        counterpart: null,
        time: "2 weeks ago",
        icon: Heart,
      },
    ],
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-secondary-cream">
        {/* Cover Photo */}
        <div className="relative h-64 sm:h-80 bg-gradient-to-r from-primary-dark to-secondary-navy">
          <img src={userProfile.coverPhoto || "/placeholder.svg"} alt="Cover" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black bg-opacity-30"></div>
          <button className="absolute top-4 right-4 bg-white bg-opacity-20 backdrop-blur-sm text-white p-2 rounded-lg hover:bg-opacity-30 transition-colors">
            <Camera className="w-5 h-5" />
          </button>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Profile Header */}
          <div className="relative -mt-20 mb-8">
            <div className="flex flex-col sm:flex-row items-center sm:items-end space-y-4 sm:space-y-0 sm:space-x-6">
              {/* Profile Photo */}
              <div className="relative">
                <img
                  src={userProfile.profilePhoto || "/placeholder.svg"}
                  alt={userProfile.name}
                  className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
                />
                <button className="absolute bottom-2 right-2 bg-primary-dark text-white p-2 rounded-full hover:bg-opacity-90 transition-colors">
                  <Camera className="w-4 h-4" />
                </button>
              </div>

              {/* Profile Info */}
              <div className="text-center sm:text-left flex-1">
                <h1 className="text-3xl font-playfair font-bold text-primary-dark mb-2">{userProfile.name}</h1>
                <p className="text-gray-600 mb-2">{userProfile.email}</p>
                <div className="flex items-center justify-center sm:justify-start text-sm text-gray-500">
                  <Calendar className="w-4 h-4 mr-1" />
                  <span>Joined {userProfile.joinDate}</span>
                </div>
                                <div className="flex items-center justify-center sm:justify-start text-sm text-gray-500">
                  <Cake className="w-4 h-4 mr-1" />
                  <span>Birthday {userProfile.Birthday}</span>
                </div>
              </div>

              {/* Edit Profile Button */}
              <button className="btn-primary flex items-center space-x-2">
                <Edit className="w-4 h-4" />
                <span>Edit Profile</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              {/* Bio Card */}
              <div className="card">
                <h2 className="text-lg font-semibold text-primary-dark mb-4">Bio</h2>
                <p className="text-gray-700 leading-relaxed">{userProfile.bio}</p>
              </div>

              {/* Social Accounts */}
              <div className="card">
                <h2 className="text-lg font-semibold text-primary-dark mb-4">Social Accounts</h2>
                <div className="space-y-3">
                  {userProfile.socialAccounts.map((account, index) => {
                    const Icon = account.icon
                    return (
                      <a
                        key={index}
                        href={account.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                      >
                        <Icon className="w-5 h-5 text-gray-600 group-hover:text-primary-dark transition-colors" />
                        <div>
                          <p className="font-medium text-gray-900">{account.platform}</p>
                          <p className="text-sm text-gray-500">{account.username}</p>
                        </div>
                      </a>
                    )
                  })}
                </div>
              </div>

              {/* Contact Information */}
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-primary-dark">Contact Information</h2>
                  <button
                    onClick={() => setShowContactInfo(!showContactInfo)}
                    className="flex items-center space-x-1 text-sm text-primary-brown hover:text-primary-dark transition-colors"
                  >
                    {showContactInfo ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    <span>{showContactInfo ? "Hide" : "Show"}</span>
                  </button>
                </div>

                {showContactInfo && (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-gray-600" />
                      <span className="text-gray-700">{userProfile.phone}</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-gray-600 mt-0.5" />
                      <span className="text-gray-700">{userProfile.address}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Wishlist */}
              <div className="card">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-primary-dark flex items-center">
                    <Heart className="w-5 h-5 mr-2" />
                    Wishlist
                  </h2>
                  <span className="text-sm text-gray-500">{userProfile.wishlistItems.length} items</span>
                </div>

                <div className="space-y-3">
                  {userProfile.wishlistItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <h3 className="font-medium text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-500">
                          {item.category} • Added {item.dateAdded}
                        </p>
                      </div>
                      <button className="text-primary-dark hover:text-primary-brown transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <button className="text-primary-dark hover:underline text-sm font-medium">
                    View all wishlist items →
                  </button>
                </div>
              </div>

              {/* Preference List */}
              <div className="card">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-primary-dark flex items-center">
                    <List className="w-5 h-5 mr-2" />
                    Preference List
                  </h2>
                </div>

                <div className="space-y-4">
                  {userProfile.preferences.map((preference) => (
                    <div key={preference.id} className="p-3 bg-gray-50 rounded-lg">
                      <h3 className="font-medium text-gray-900 mb-2">{preference.category}</h3>
                      <div className="flex flex-wrap gap-2">
                        {preference.items.map((item, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-primary-light bg-opacity-20 text-primary-dark text-sm rounded-full"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <button className="text-primary-dark hover:underline text-sm font-medium">
                    Manage preferences →
                  </button>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="card">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-primary-dark flex items-center">
                    <Activity className="w-5 h-5 mr-2" />
                    Recent Activity
                  </h2>
                </div>

                <div className="space-y-4">
                  {userProfile.recentActivity.map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="w-8 h-8 bg-primary-light rounded-full flex items-center justify-center flex-shrink-0">
                        <activity.icon className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-900 mb-1">
                          {activity.message}
                          {activity.counterpart && (
                            <span className="font-medium text-primary-dark"> {activity.counterpart}</span>
                          )}
                        </p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          activity.type === "gift_received"
                            ? "bg-green-100 text-green-600"
                            : activity.type === "gift_sent"
                              ? "bg-blue-100 text-blue-600"
                              : "bg-purple-100 text-purple-600"
                        }`}
                      >
                        {activity.type.replace("_", " ")}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <button className="text-primary-dark hover:underline text-sm font-medium">View all activity →</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
