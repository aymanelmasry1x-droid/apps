"use client";
import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Filter,
  ChevronDown,
  ShoppingBag,
  Heart,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useStore } from "../../store/useStore";
import { toast } from "sonner";

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeCollection, setActiveCollection] = useState("All");
  const [priceRange, setPriceRange] = useState(300);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [sortBy, setSortBy] = useState("newest");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const addToCart = useStore((state) => state.addToCart);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const wishlist = useStore((state) => state.wishlist);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const response = await fetch("/api/products");
        if (!response.ok) {
          throw new Error(
            `Failed to fetch products: [${response.status}] ${response.statusText}`,
          );
        }
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load products");
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const categories = ["All", "Men", "Women", "Accessories", "Limited Drop"];
  const collections = [
    "All",
    "Urban Rebellion",
    "Midnight Drop",
    "Neon Escape",
  ];

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesCategory =
          activeCategory === "All" || p.category === activeCategory;
        const matchesCollection =
          activeCollection === "All" || p.collection === activeCollection;
        const matchesPrice = p.price <= priceRange;
        const matchesSearch = p.name
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
        return (
          matchesCategory && matchesCollection && matchesPrice && matchesSearch
        );
      })
      .sort((a, b) => {
        if (sortBy === "price-low") return a.price - b.price;
        if (sortBy === "price-high") return b.price - a.price;
        return 0; // newest/default
      });
  }, [
    activeCategory,
    activeCollection,
    priceRange,
    searchQuery,
    sortBy,
    products,
  ]);

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    // Default to first size/color for quick add
    addToCart(product, product.sizes[0], product.colors[0]);
    toast.success(`${product.name} added to cart`);
  };

  const handleToggleWishlist = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    const isWishlisted = wishlist.some((item) => item.id === product.id);
    if (!isWishlisted) {
      toast.success(`${product.name} added to wishlist`);
    }
  };

  if (loading) {
    return (
      <div className="bg-[#0B0B0B] min-h-screen pt-12 pb-24 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#39FF14] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white/50 uppercase tracking-widest text-xs">
            Loading...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0B0B0B] min-h-screen pt-12 pb-24">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12">
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-4">
          The <span className="text-[#39FF14]">Archive</span>
        </h1>
        <p className="text-white/50 max-w-xl">
          Curated streetwear essentials designed for those who navigate the
          urban landscape with purpose.
        </p>
      </div>

      {/* Toolbar */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="flex items-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-3 text-sm font-bold uppercase tracking-widest transition-colors"
          >
            <SlidersHorizontal size={18} />
            <span>Filters</span>
          </button>
          <div className="relative flex-1 md:w-64">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
              size={18}
            />
            <input
              type="text"
              placeholder="Search gear..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-[#39FF14] transition-colors"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <span className="text-white/30 text-xs uppercase tracking-widest hidden sm:block">
            Sort By:
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white/5 border border-white/10 text-white text-sm py-3 px-4 focus:outline-none focus:border-[#39FF14] cursor-pointer"
          >
            <option value="newest">Newest First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlist.some(
              (item) => item.id === product.id,
            );
            return (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="group relative"
              >
                <a href={`/product/${product.id}`}>
                  <div className="relative aspect-[3/4] overflow-hidden bg-white/5 border border-white/10 mb-6">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                    />
                    {/* Action Overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center space-y-4">
                      <button
                        onClick={(e) => handleAddToCart(e, product)}
                        className="w-48 py-3 bg-[#39FF14] text-black font-black uppercase tracking-widest text-xs translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                      >
                        Add to Cart
                      </button>
                      <button
                        onClick={(e) => handleToggleWishlist(e, product)}
                        className={`w-48 py-3 border ${isWishlisted ? "bg-white text-black border-white" : "border-white/20 text-white"} font-black uppercase tracking-widest text-xs translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75`}
                      >
                        {isWishlisted ? "Wishlisted" : "Add to Wishlist"}
                      </button>
                    </div>
                    {/* Quick Labels */}
                    <div className="absolute top-4 right-4 flex flex-col space-y-2">
                      {product.collection === "Limited Drop" && (
                        <span className="bg-red-600 text-white text-[8px] font-black px-2 py-1 uppercase tracking-[0.2em]">
                          Limited
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-white/30 text-[10px] uppercase tracking-[0.3em]">
                      {product.category} • {product.collection}
                    </p>
                    <h3 className="text-white font-bold text-lg tracking-tight group-hover:text-[#39FF14] transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <p className="text-white font-black">${product.price}</p>
                      <div className="flex items-center space-x-1">
                        <Heart
                          size={12}
                          className={
                            isWishlisted
                              ? "fill-[#39FF14] text-[#39FF14]"
                              : "text-white/20"
                          }
                        />
                        <span className="text-[10px] text-white/30">
                          {product.reviews}
                        </span>
                      </div>
                    </div>
                  </div>
                </a>
              </motion.div>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-24 text-center">
            <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">
              No Gear Found
            </h3>
            <p className="text-white/50 mb-8">
              Try adjusting your filters or search query.
            </p>
            <button
              onClick={() => {
                setActiveCategory("All");
                setActiveCollection("All");
                setPriceRange(300);
                setSearchQuery("");
              }}
              className="px-8 py-4 border border-[#39FF14] text-[#39FF14] font-black uppercase tracking-widest text-xs hover:bg-[#39FF14] hover:text-black transition-all"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Filter Sidebar Drawer */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-[#0B0B0B] border-l border-white/10 z-[70] p-8 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-12">
                <h2 className="text-3xl font-black uppercase tracking-tighter">
                  Filter By
                </h2>
                <button
                  onClick={() => setIsSidebarOpen(false)}
                  className="text-white/50 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Categories */}
              <div className="mb-10">
                <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">
                  Categories
                </h4>
                <div className="flex flex-wrap gap-3">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-4 py-2 text-xs font-bold uppercase tracking-widest border transition-all ${
                        activeCategory === cat
                          ? "bg-[#39FF14] text-black border-[#39FF14]"
                          : "bg-transparent text-white/50 border-white/10 hover:border-white"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Collections */}
              <div className="mb-10">
                <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">
                  Collections
                </h4>
                <div className="flex flex-wrap gap-3">
                  {collections.map((col) => (
                    <button
                      key={col}
                      onClick={() => setActiveCollection(col)}
                      className={`px-4 py-2 text-xs font-bold uppercase tracking-widest border transition-all ${
                        activeCollection === col
                          ? "bg-[#39FF14] text-black border-[#39FF14]"
                          : "bg-transparent text-white/50 border-white/10 hover:border-white"
                      }`}
                    >
                      {col}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-10">
                <div className="flex justify-between items-center mb-6">
                  <h4 className="text-white font-bold text-sm uppercase tracking-widest">
                    Max Price
                  </h4>
                  <span className="text-[#39FF14] font-black">
                    ${priceRange}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="300"
                  step="10"
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                  className="w-full accent-[#39FF14] bg-white/10 h-1 appearance-none rounded-full"
                />
              </div>

              <button
                onClick={() => setIsSidebarOpen(false)}
                className="w-full py-5 bg-[#39FF14] text-black font-black uppercase tracking-widest hover:bg-white transition-colors mt-8"
              >
                Apply Filters
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
