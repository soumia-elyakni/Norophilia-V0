"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { useLanguage } from "@/contexts/LanguageContext"
import { Plus, Users, List, User, Activity, Gift } from "lucide-react"
import Link from "next/link"
import AddFriendInline from "@/components/ui/AddFriendInline"
import CreateWishlistItemModal from "@/components/ui/CreateWishlistItemModal"
import AlertOverlay from "@/components/ui/AlertOverlay"

export default function Dashboard() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const [showAddFriend, setShowAddFriend] = useState(false)
  const [showCreateItemModal, setShowCreateItemModal] = useState(false)
  const [alertMessage, setAlertMessage] = useState("")
  const [alertType, setAlertType] = useState<"success" | "error">("success")

  const handleAddFriendSuccess = (message: string) => {
    setAlertMessage(message)
    setAlertType("success")
    setShowAddFriend(false)
  }

  const handleAddFriendError = (message: string) => {
    setAlertMessage(message)
    setAlertType("error")
  }

  const quickActions = [
    {
      title: "Create New Items in My Wishlist",
      icon: Plus,
      action: () => setShowCreateItemModal(true),
      color: "bg-primary-dark",
    },
    {
      title: t("dashboard.addFriend"),
      icon: Users,
      action: () => setShowAddFriend(true),
      color: "bg-primary-brown",
    },
    {
      title: t("dashboard.viewProfile"),
      icon: User,
      href: "/profile",
      color: "bg-secondary-navy",
    },
  ]

  const recentActivity = [
    {
      type: "list_created",
      message: 'You created a new wishlist "Birthday 2024"',
      time: "2 hours ago",
      icon: List,
    },
    {
      type: "friend_added",
      message: "Sarah joined your friends list",
      time: "1 day ago",
      icon: Users,
    },
    {
      type: "gift_received",
      message: "You received a gift from John",
      time: "3 days ago",
      icon: Gift,
    },
  ]

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-playfair font-bold text-primary-dark mb-2">
            {t("dashboard.welcome")}, {user?.name}!
          </h1>
          <p className="text-gray-600">Here's what's happening with your wishlists and friends</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <div className="card">
              <h2 className="text-xl font-semibold text-primary-dark mb-6 flex items-center">
                <Activity className="w-5 h-5 mr-2" />
                {t("dashboard.quickActions")}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {quickActions.map((action, index) => (
                  <div key={index}>
                    {action.href ? (
                      <Link
                        href={action.href}
                        className="group p-6 rounded-lg border-2 border-gray-100 hover:border-primary-light transition-all duration-200 text-center block"
                      >
                        <div
                          className={`w-12 h-12 ${action.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
                        >
                          <action.icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-medium text-gray-900 group-hover:text-primary-dark transition-colors">
                          {action.title}
                        </h3>
                      </Link>
                    ) : (
                      <button
                        onClick={action.action}
                        className="group p-6 rounded-lg border-2 border-gray-100 hover:border-primary-light transition-all duration-200 text-center w-full"
                      >
                        <div
                          className={`w-12 h-12 ${action.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
                        >
                          <action.icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-medium text-gray-900 group-hover:text-primary-dark transition-colors">
                          {action.title}
                        </h3>
                      </button>
                    )}

                    {/* Add Friend Inline Input */}
                    {index === 1 && showAddFriend && (
                      <div className="mt-4">
                        <AddFriendInline
                          onSuccess={handleAddFriendSuccess}
                          onError={handleAddFriendError}
                          onCancel={() => setShowAddFriend(false)}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
              <div className="card text-center">
                <div className="text-3xl font-bold text-primary-dark mb-2">5</div>
                <div className="text-gray-600">Active Lists</div>
              </div>
              <div className="card text-center">
                <div className="text-3xl font-bold text-primary-brown mb-2">12</div>
                <div className="text-gray-600">Friends</div>
              </div>
              <div className="card text-center">
                <div className="text-3xl font-bold text-secondary-navy mb-2">8</div>
                <div className="text-gray-600">Gifts Received</div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card">
            <h2 className="text-xl font-semibold text-primary-dark mb-6">{t("dashboard.recentActivity")}</h2>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="w-8 h-8 bg-primary-light rounded-full flex items-center justify-center flex-shrink-0">
                    <activity.icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900 mb-1">{activity.message}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-gray-100">
              <Link href="/activity" className="text-primary-dark hover:underline text-sm font-medium">
                View all activity →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Create Wishlist Item Modal */}
      <CreateWishlistItemModal isOpen={showCreateItemModal} onClose={() => setShowCreateItemModal(false)} />

      {/* Alert Overlay */}
      <AlertOverlay
        message={alertMessage}
        type={alertType}
        isVisible={!!alertMessage}
        onClose={() => setAlertMessage("")}
      />
    </>
  )
}
