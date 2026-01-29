"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { useLanguage } from "@/contexts/LanguageContext"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { useRouter, useParams } from "next/navigation"
import { Heart, ArrowLeft, Star, Package, Truck, Shield, Share2, Plus, Minus } from "lucide-react"
import { toast } from "@/components/ui/Toaster"

// Mock product detail data
const getProductBySlug = (slug: string) => {
  const products = {
    "vintage-leather-journal": {
      id: 1,
      slug: "vintage-leather-journal",
      title: "Vintage Leather Journal",
      description:
        "This handcrafted leather journal is perfect for capturing your thoughts, dreams, and memories. Made from genuine Italian leather with aged brass hardware, each journal is unique with its own character and patina. The cream-colored pages are made from acid-free paper, ensuring your writings will last for generations.",
      fullDescription: `
        <h3>Product Details</h3>
        <p>Our Vintage Leather Journal combines traditional craftsmanship with modern functionality. Each journal is carefully handmade by skilled artisans using time-honored techniques passed down through generations.</p>
        
        <h4>Features:</h4>
        <ul>
          <li>Genuine Italian leather cover with natural aging</li>
          <li>200 pages of premium acid-free paper (100gsm)</li>
          <li>Aged brass hardware and closure strap</li>
          <li>Ribbon bookmark included</li>
          <li>Elastic band closure</li>
          <li>Dimensions: 5.5" x 8.25" (14cm x 21cm)</li>
        </ul>

        <h4>Care Instructions:</h4>
        <p>To maintain the leather's natural beauty, occasionally treat with leather conditioner. Avoid exposure to excessive moisture or direct sunlight.</p>
      `,
      price: 45.99,
      originalPrice: 59.99,
      category: "Books",
      images: [
        "/placeholder.svg?height=500&width=500&text=Leather+Journal+1",
        "/placeholder.svg?height=500&width=500&text=Leather+Journal+2",
        "/placeholder.svg?height=500&width=500&text=Leather+Journal+3",
      ],
      inStock: true,
      stockCount: 15,
      isNew: true,
      rating: 4.8,
      reviews: 124,
      specifications: {
        Material: "Genuine Italian Leather",
        Pages: "200 pages",
        "Paper Weight": "100gsm",
        Dimensions: '5.5" x 8.25"',
        Closure: "Elastic band with brass buckle",
        Origin: "Handmade in Italy",
      },
    },
    "birthday-celebration-pack": {
      id: 5,
      slug: "birthday-celebration-pack",
      title: "Birthday Celebration Pack",
      description: "Everything you need for the perfect birthday celebration in one convenient package.",
      fullDescription: `
        <h3>Complete Birthday Package</h3>
        <p>Make any birthday unforgettable with our comprehensive celebration pack. This carefully curated collection includes everything needed to create magical birthday moments.</p>
      `,
      price: 89.99,
      originalPrice: 109.99,
      category: "Packs",
      images: [
        "/placeholder.svg?height=500&width=500&text=Birthday+Pack+1",
        "/placeholder.svg?height=500&width=500&text=Birthday+Pack+2",
      ],
      inStock: true,
      stockCount: 8,
      isNew: true,
      rating: 4.5,
      reviews: 43,
      isPack: true,
      packItems: [
        "Premium birthday banner (customizable)",
        "Set of 20 latex balloons (mixed colors)",
        "3 foil number balloons",
        "Birthday crown",
        "Party confetti (biodegradable)",
        "Gift wrapping paper (3 sheets)",
        "Ribbon and bow set",
        "Birthday card with envelope",
        "Cake candles (set of 10)",
        "Party favor bags (6 pieces)",
      ],
      specifications: {
        "Package Weight": "2.5 lbs",
        "Suitable For": "Ages 3+",
        Theme: "Universal Birthday",
        "Color Scheme": "Multi-color",
        "Eco-Friendly": "Yes (biodegradable confetti)",
      },
    },
  }

  return products[slug as keyof typeof products] || null
}

export default function ProductDetailPage() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const router = useRouter()
  const params = useParams()
  const slug = params.slug as string

  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isInWishlist, setIsInWishlist] = useState(false)

  // Redirect if not logged in
  if (!user) {
    router.push("/")
    return null
  }

  const product = getProductBySlug(slug)

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
            <button onClick={() => router.push("/market")} className="btn-primary">
              Back to Market
            </button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const handleAddToWishlist = () => {
    setIsInWishlist(!isInWishlist)
    toast.success(isInWishlist ? "Removed from wishlist" : "Added to wishlist!")
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.title,
          text: product.description,
          url: window.location.href,
        })
      } catch (error) {
        console.log("Error sharing:", error)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      toast.success("Link copied to clipboard!")
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-secondary-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
            <button
              onClick={() => router.push("/market")}
              className="flex items-center space-x-1 hover:text-primary-dark transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Market</span>
            </button>
            <span>/</span>
            <span>{product.category}</span>
            <span>/</span>
            <span className="text-gray-900">{product.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="aspect-square bg-white rounded-xl overflow-hidden shadow-sm">
                <img
                  src={product.images[selectedImage] || "/placeholder.svg"}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Thumbnail Images */}
              {product.images.length > 1 && (
                <div className="flex space-x-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                        selectedImage === index ? "border-primary-dark" : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <img
                        src={image || "/placeholder.svg"}
                        alt={`${product.title} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Header */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-block bg-primary-light bg-opacity-20 text-primary-dark text-sm px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                  <button onClick={handleShare} className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>

                <h1 className="text-3xl font-playfair font-bold text-gray-900 mb-4">{product.title}</h1>

                {/* Rating */}
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center space-x-3 mb-6">
                  <span className="text-3xl font-bold text-primary-dark">${product.price}</span>
                  {product.originalPrice && (
                    <>
                      <span className="text-xl text-gray-500 line-through">${product.originalPrice}</span>
                      <span className="bg-red-100 text-red-600 text-sm px-2 py-1 rounded-full">
                        Save ${(product.originalPrice - product.price).toFixed(2)}
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Description */}
              <div>
                <p className="text-gray-700 leading-relaxed">{product.description}</p>
              </div>

              {/* Pack Items (if applicable) */}
              {product.isPack && product.packItems && (
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <Package className="w-5 h-5 mr-2" />
                    What's Included
                  </h3>
                  <ul className="space-y-2">
                    {product.packItems.map((item, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 bg-primary-light rounded-full mr-3 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Quantity & Actions */}
              <div className="space-y-4">
                {/* Stock Status */}
                <div className="flex items-center space-x-2">
                  {product.inStock ? (
                    <>
                      <div className="w-3 h-3 bg-green-500 rounded-full" />
                      <span className="text-green-600 font-medium">In Stock ({product.stockCount} available)</span>
                    </>
                  ) : (
                    <>
                      <div className="w-3 h-3 bg-red-500 rounded-full" />
                      <span className="text-red-600 font-medium">Out of Stock</span>
                    </>
                  )}
                </div>

                {/* Quantity Selector */}
                {product.inStock && (
                  <div className="flex items-center space-x-4">
                    <span className="text-gray-700 font-medium">Quantity:</span>
                    <div className="flex items-center border border-gray-200 rounded-lg">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="p-2 hover:bg-gray-50 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-4 py-2 font-medium">{quantity}</span>
                      <button
                        onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                        className="p-2 hover:bg-gray-50 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex space-x-4">
                  <button
                    onClick={handleAddToWishlist}
                    className={`flex-1 flex items-center justify-center space-x-2 py-3 px-6 rounded-lg border-2 transition-colors ${
                      isInWishlist
                        ? "bg-red-50 border-red-200 text-red-600"
                        : "border-primary-dark text-primary-dark hover:bg-primary-dark hover:text-white"
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isInWishlist ? "fill-current" : ""}`} />
                    <span>{isInWishlist ? "In Wishlist" : "Add to Wishlist"}</span>
                  </button>
                </div>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Truck className="w-4 h-4" />
                  <span>Free Shipping</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Shield className="w-4 h-4" />
                  <span>Quality Guarantee</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Package className="w-4 h-4" />
                  <span>Gift Wrapping</span>
                </div>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Full Description */}
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">Product Details</h2>
              <div
                className="prose prose-gray max-w-none"
                dangerouslySetInnerHTML={{ __html: product.fullDescription }}
              />
            </div>

            {/* Specifications */}
            <div className="bg-white rounded-xl p-8 shadow-sm">
              <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-6">Specifications</h2>
              <dl className="space-y-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-gray-100 last:border-b-0">
                    <dt className="font-medium text-gray-700">{key}:</dt>
                    <dd className="text-gray-600">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
