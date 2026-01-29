"use client"

import { useState, useMemo } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { useLanguage } from "@/contexts/LanguageContext"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import { useRouter } from "next/navigation"
import {
  Search,
  Filter,
  Heart,
  Eye,
  ChevronDown,
  Gift,
  Ribbon,
  Package,
  CandlestickChartIcon as Candle,
  Book,
  Palette,
  Star,
  ShoppingBag,
} from "lucide-react"

// Mock product data
const mockProducts = [
  {
    id: 1,
    slug: "vintage-leather-journal",
    title: "Vintage Leather Journal",
    description: "Handcrafted leather journal perfect for writing memories",
    price: 45.99,
    originalPrice: 59.99,
    category: "Books",
    categorySlug: "books",
    image: "/placeholder.svg?height=300&width=300&text=Leather+Journal",
    inStock: true,
    isNew: true,
    rating: 4.8,
    reviews: 124,
  },
  {
    id: 2,
    slug: "luxury-gift-box",
    title: "Luxury Gift Box Set",
    description: "Elegant gift box with premium wrapping materials",
    price: 29.99,
    originalPrice: null,
    category: "Gift Decorations",
    categorySlug: "gift-decorations",
    image: "/placeholder.svg?height=300&width=300&text=Gift+Box",
    inStock: true,
    isNew: false,
    rating: 4.6,
    reviews: 89,
  },
  {
    id: 3,
    slug: "aromatherapy-candle-set",
    title: "Aromatherapy Candle Set",
    description: "Set of 3 handmade soy candles with essential oils",
    price: 34.99,
    originalPrice: 44.99,
    category: "Ambiance",
    categorySlug: "ambiance",
    image: "/placeholder.svg?height=300&width=300&text=Candle+Set",
    inStock: true,
    isNew: true,
    rating: 4.9,
    reviews: 156,
  },
  {
    id: 4,
    slug: "handmade-ceramic-mug",
    title: "Handmade Ceramic Mug",
    description: "Unique ceramic mug crafted by local artisans",
    price: 18.99,
    originalPrice: null,
    category: "Handmade",
    categorySlug: "handmade",
    image: "/placeholder.svg?height=300&width=300&text=Ceramic+Mug",
    inStock: false,
    isNew: false,
    rating: 4.7,
    reviews: 67,
  },
  {
    id: 5,
    slug: "birthday-celebration-pack",
    title: "Birthday Celebration Pack",
    description: "Complete birthday package with decorations and gifts",
    price: 89.99,
    originalPrice: 109.99,
    category: "Packs",
    categorySlug: "packs",
    image: "/placeholder.svg?height=300&width=300&text=Birthday+Pack",
    inStock: true,
    isNew: true,
    rating: 4.5,
    reviews: 43,
  },
  {
    id: 6,
    slug: "premium-gift-items",
    title: "Premium Gift Collection",
    description: "Curated selection of premium gift items",
    price: 125.99,
    originalPrice: null,
    category: "Gift Items",
    categorySlug: "gift-items",
    image: "/placeholder.svg?height=300&width=300&text=Premium+Gifts",
    inStock: true,
    isNew: false,
    rating: 4.8,
    reviews: 92,
  },
]

const categories = [
  { id: "gift-items", name: "Gift Items", icon: Gift, count: 24 },
  { id: "gift-decorations", name: "Gift Decorations", icon: Ribbon, count: 18 },
  { id: "packs", name: "Packs", icon: Package, count: 12 },
  { id: "ambiance", name: "Ambiance", icon: Candle, count: 15 },
  { id: "books", name: "Books", icon: Book, count: 32 },
  { id: "handmade", name: "Handmade", icon: Palette, count: 28 },
]

export default function MarketPage() {
  const { user } = useAuth()
  const router = useRouter()
  const { t } = useLanguage()

  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("name-asc")
  const [priceRange, setPriceRange] = useState([0, 200])
  const [showDiscountedOnly, setShowDiscountedOnly] = useState(false)
  const [showInStockOnly, setShowInStockOnly] = useState(false)
  const [wishlist, setWishlist] = useState<number[]>([])

  // Market is accessible to all users - no redirect needed

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    const filtered = mockProducts.filter((product) => {
      // Category filter
      if (selectedCategory !== "all" && product.categorySlug !== selectedCategory) {
        return false
      }

      // Search filter
      if (
        searchQuery &&
        !product.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !product.description.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false
      }

      // Price range filter
      if (product.price < priceRange[0] || product.price > priceRange[1]) {
        return false
      }

      // Discount filter
      if (showDiscountedOnly && !product.originalPrice) {
        return false
      }

      // Stock filter
      if (showInStockOnly && !product.inStock) {
        return false
      }

      return true
    })

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.price - b.price
        case "price-desc":
          return b.price - a.price
        case "name-asc":
          return a.title.localeCompare(b.title)
        case "name-desc":
          return b.title.localeCompare(a.title)
        case "new":
          return b.isNew ? 1 : -1
        default:
          return 0
      }
    })

    return filtered
  }, [selectedCategory, searchQuery, sortBy, priceRange, showDiscountedOnly, showInStockOnly])

  const toggleWishlist = (productId: number) => {
    setWishlist((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-secondary-cream">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary-dark to-secondary-navy py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="flex items-center justify-center mb-4">
                <ShoppingBag className="w-12 h-12 text-primary-light mr-4" />
                <h1 className="text-4xl font-playfair font-bold text-white">Our Market</h1>
              </div>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Discover unique gifts and treasures curated especially for meaningful moments
              </p>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar - Categories */}
            <aside className="lg:w-64 flex-shrink-0">
              <div className="bg-white rounded-xl shadow-sm p-6 sticky top-8">
                <h2 className="text-lg font-semibold text-primary-dark mb-4">Categories</h2>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory("all")}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
                      selectedCategory === "all" ? "bg-primary-dark text-white" : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <span>All Products</span>
                    <span className="text-sm opacity-75">{mockProducts.length}</span>
                  </button>

                  {categories.map((category) => {
                    const Icon = category.icon
                    return (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
                          selectedCategory === category.id
                            ? "bg-primary-dark text-white"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <div className="flex items-center">
                          <Icon className="w-4 h-4 mr-2" />
                          <span>{category.name}</span>
                        </div>
                        <span className="text-sm opacity-75">{category.count}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Filters */}
              <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
                <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
                  {/* Search */}
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Search products..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-dark focus:border-transparent"
                    />
                  </div>

                  {/* Sort */}
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="appearance-none bg-white border border-gray-200 rounded-lg px-4 py-2 pr-8 focus:ring-2 focus:ring-primary-dark focus:border-transparent"
                    >
                      <option value="name-asc">Name A-Z</option>
                      <option value="name-desc">Name Z-A</option>
                      <option value="price-asc">Price Low to High</option>
                      <option value="price-desc">Price High to Low</option>
                      <option value="new">New Arrivals</option>
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
                  </div>

                  {/* Filter Toggle */}
                  <button className="flex items-center space-x-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <Filter className="w-4 h-4" />
                    <span>Filters</span>
                  </button>
                </div>

                {/* Additional Filters */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex flex-wrap gap-4 items-center">
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={showDiscountedOnly}
                        onChange={(e) => setShowDiscountedOnly(e.target.checked)}
                        className="rounded border-gray-300 text-primary-dark focus:ring-primary-dark"
                      />
                      <span className="text-sm text-gray-700">Discounted only</span>
                    </label>

                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={showInStockOnly}
                        onChange={(e) => setShowInStockOnly(e.target.checked)}
                        className="rounded border-gray-300 text-primary-dark focus:ring-primary-dark"
                      />
                      <span className="text-sm text-gray-700">In stock only</span>
                    </label>

                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-700">Price range:</span>
                      <input
                        type="range"
                        min="0"
                        max="200"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([0, Number.parseInt(e.target.value)])}
                        className="w-24"
                      />
                      <span className="text-sm text-gray-700">${priceRange[1]}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Results Count */}
              <div className="mb-6">
                <p className="text-gray-600">
                  Showing {filteredProducts.length} of {mockProducts.length} products
                </p>
              </div>

              {/* Product Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                  >
                    {/* Product Image */}
                    <div className="relative aspect-square">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.title}
                        className="w-full h-full object-cover"
                      />
                      {product.isNew && (
                        <span className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                          New
                        </span>
                      )}
                      {product.originalPrice && (
                        <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                          Sale
                        </span>
                      )}
                      {!product.inStock && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                          <span className="text-white font-medium">Out of Stock</span>
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="p-4">
                      {/* Category Tag */}
                      <span className="inline-block bg-primary-light bg-opacity-20 text-primary-dark text-xs px-2 py-1 rounded-full mb-2">
                        {product.category}
                      </span>

                      {/* Title */}
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">{product.title}</h3>

                      {/* Description */}
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>

                      {/* Rating */}
                      <div className="flex items-center mb-3">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-500 ml-2">({product.reviews})</span>
                      </div>

                      {/* Price */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-bold text-primary-dark">${product.price}</span>
                          {product.originalPrice && (
                            <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex space-x-2">
                        <div className="relative group">
                          <button
                            onClick={() => (user ? toggleWishlist(product.id) : null)}
                            disabled={!user}
                            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-lg border transition-colors ${
                              !user
                                ? "border-gray-200 text-gray-400 cursor-not-allowed bg-gray-50"
                                : wishlist.includes(product.id)
                                  ? "bg-red-50 border-red-200 text-red-600"
                                  : "border-gray-200 text-gray-700 hover:bg-gray-50"
                            }`}
                          >
                            <Heart
                              className={`w-4 h-4 ${user && wishlist.includes(product.id) ? "fill-current" : ""}`}
                            />
                            <span className="text-sm">Wishlist</span>
                          </button>

                          {!user && (
                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10">
                              Please log in to add this item to your wishlist
                              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                            </div>
                          )}
                        </div>

                        <button
                          onClick={() => router.push(`/market/${product.slug}`)}
                          className="flex-1 flex items-center justify-center space-x-2 py-2 px-3 bg-primary-dark text-white rounded-lg hover:bg-opacity-90 transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                          <span className="text-sm">View More</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* No Results */}
              {filteredProducts.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
                  <p className="text-gray-600">Try adjusting your search or filter criteria</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
