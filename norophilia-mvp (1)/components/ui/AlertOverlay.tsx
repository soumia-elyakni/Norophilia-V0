"use client"

import { useEffect } from "react"
import { CheckCircle, XCircle } from "lucide-react"

interface AlertOverlayProps {
  message: string
  type: "success" | "error"
  isVisible: boolean
  onClose: () => void
}

export default function AlertOverlay({ message, type, isVisible, onClose }: AlertOverlayProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose()
      }, 3000)

      return () => clearTimeout(timer)
    }
  }, [isVisible, onClose])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 max-w-md w-full text-center shadow-2xl">
        <div className="flex items-center justify-center mb-4">
          {type === "success" ? (
            <CheckCircle className="w-12 h-12 text-green-500" />
          ) : (
            <XCircle className="w-12 h-12 text-red-500" />
          )}
        </div>
        <p className="text-lg font-medium text-gray-900 mb-4">{message}</p>
        <button onClick={onClose} className="btn-primary w-full flex items-center justify-center space-x-2">
          <span>OK</span>
        </button>
      </div>
    </div>
  )
}
