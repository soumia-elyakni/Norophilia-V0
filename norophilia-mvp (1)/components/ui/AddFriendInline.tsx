"use client"

import type React from "react"

import { useState } from "react"
import { useLanguage } from "@/contexts/LanguageContext"
import { Plus, X, Loader2 } from "lucide-react"

interface AddFriendInlineProps {
  onSuccess: (message: string) => void
  onError: (message: string) => void
  onCancel: () => void
}

export default function AddFriendInline({ onSuccess, onError, onCancel }: AddFriendInlineProps) {
  const { t } = useLanguage()
  const [friendInput, setFriendInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleAddFriend = async () => {
    if (!friendInput.trim()) return

    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Mock logic for demonstration
      const mockUsers = ["sarah@example.com", "john.doe", "marie123", "ahmed.hassan"]
      const userExists = mockUsers.some(
        (user) =>
          user.toLowerCase().includes(friendInput.toLowerCase()) ||
          friendInput.toLowerCase().includes(user.toLowerCase()),
      )

      if (userExists) {
        onSuccess("Request sent.")
      } else {
        onError("No user with that ID/email/name exists.")
      }

      setFriendInput("")
    } catch (error) {
      onError("Failed to send friend request. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddFriend()
    } else if (e.key === "Escape") {
      onCancel()
    }
  }

  return (
    <div className="bg-gray-50 rounded-lg p-4 border-2 border-primary-light">
      <div className="flex items-center space-x-2 mb-3">
        <input
          type="text"
          value={friendInput}
          onChange={(e) => setFriendInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter friend's name, ID, or email"
          className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-dark focus:border-transparent text-sm"
          disabled={isLoading}
          autoFocus
        />
        <button
          onClick={handleAddFriend}
          disabled={!friendInput.trim() || isLoading}
          className="w-10 h-10 bg-primary-dark text-white rounded-lg flex items-center justify-center hover:bg-opacity-90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
        </button>
        <button
          onClick={onCancel}
          className="w-10 h-10 bg-gray-300 text-gray-600 rounded-lg flex items-center justify-center hover:bg-gray-400 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <p className="text-xs text-gray-500">Press Enter to send request, Escape to cancel</p>
    </div>
  )
}
