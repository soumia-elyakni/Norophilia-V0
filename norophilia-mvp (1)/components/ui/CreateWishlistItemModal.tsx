"use client"

import type React from "react"

import { useState } from "react"
import { useLanguage } from "@/contexts/LanguageContext"
import { X, Upload, LinkIcon, Loader2 } from "lucide-react"
import { toast } from "@/components/ui/Toaster"

interface CreateWishlistItemModalProps {
  isOpen: boolean
  onClose: () => void
}

const categories = [
  { id: "gift-items", name: "Gift Items" },
  { id: "gift-decorations", name: "Gift Decorations" },
  { id: "packs", name: "Packs" },
  { id: "ambiance", name: "Ambiance" },
  { id: "books", name: "Books" },
  { id: "handmade", name: "Handmade" },
  { id: "electronics", name: "Electronics" },
  { id: "fashion", name: "Fashion" },
  { id: "home-garden", name: "Home & Garden" },
  { id: "other", name: "Other" },
]

export default function CreateWishlistItemModal({ isOpen, onClose }: CreateWishlistItemModalProps) {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    itemName: "",
    itemLink: "",
    itemPhoto: null as File | null,
    description: "",
    category: "",
    customCategory: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  if (!isOpen) return null

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.itemName.trim()) {
      newErrors.itemName = "Item name is required"
    }

    if (!formData.category) {
      newErrors.category = "Category is required"
    }

    if (formData.category === "other" && !formData.customCategory.trim()) {
      newErrors.customCategory = "Please specify the custom category"
    }

    if (!formData.itemLink.trim() && !formData.itemPhoto) {
      newErrors.itemPhoto = "Item photo is required when no link is provided"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      toast.success("Item added to your wishlist successfully!")
      onClose()
      setFormData({
        itemName: "",
        itemLink: "",
        itemPhoto: null,
        description: "",
        category: "",
        customCategory: "",
      })
      setErrors({})
    } catch (error) {
      toast.error("Failed to add item. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string | File | null) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    handleInputChange("itemPhoto", file)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-playfair font-bold text-primary-dark">Create New Items in My Wishlist</h2>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Item Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Item Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.itemName}
              onChange={(e) => handleInputChange("itemName", e.target.value)}
              className={`input-field ${errors.itemName ? "border-red-500" : ""}`}
              placeholder="Enter item name"
            />
            {errors.itemName && <p className="text-red-500 text-sm mt-1">{errors.itemName}</p>}
          </div>

          {/* Item Link */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Item Link (Optional)</label>
            <div className="relative">
              <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="url"
                value={formData.itemLink}
                onChange={(e) => handleInputChange("itemLink", e.target.value)}
                className="input-field pl-10"
                placeholder="https://example.com/product"
              />
            </div>
          </div>

          {/* Item Photo */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Item Photo {!formData.itemLink && <span className="text-red-500">*</span>}
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-light transition-colors">
              <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" id="photo-upload" />
              <label htmlFor="photo-upload" className="cursor-pointer">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">
                  {formData.itemPhoto ? formData.itemPhoto.name : "Click to upload photo or drag and drop"}
                </p>
                <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF up to 10MB</p>
              </label>
            </div>
            {errors.itemPhoto && <p className="text-red-500 text-sm mt-1">{errors.itemPhoto}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description (Optional)</label>
            <textarea
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
              rows={3}
              className="input-field resize-none"
              placeholder="Add a description for this item..."
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.category}
              onChange={(e) => handleInputChange("category", e.target.value)}
              className={`input-field ${errors.category ? "border-red-500" : ""}`}
            >
              <option value="">Select a category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
          </div>

          {/* Custom Category */}
          {formData.category === "other" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Custom Category <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.customCategory}
                onChange={(e) => handleInputChange("customCategory", e.target.value)}
                className={`input-field ${errors.customCategory ? "border-red-500" : ""}`}
                placeholder="Specify your custom category"
              />
              {errors.customCategory && <p className="text-red-500 text-sm mt-1">{errors.customCategory}</p>}
            </div>
          )}

          {/* Buttons */}
          <div className="flex space-x-4 pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{isLoading ? "Creating..." : "Confirm"}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
