"use client";
import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  ShoppingBag,
  Heart,
  Star,
  ShieldCheck,
  Truck,
  RefreshCw,
  ChevronRight,
  Minus,
  Plus,
} from "lucide-react";
import { useStore } from "../../../store/useStore";
import { toast } from "sonner";

export default function ProductDetailsPage({ params }) {
  const { id } = params;
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  const addToCart = useStore((state) => state.addToCart);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const wishlist = useStore((state) => state.wishlist);

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const response = await fetch(`/api/products/${id}`);
        if (!response.ok) {
          throw new Error(
            `Failed to fetch product: [${response.status}] ${response.statusText}`,
          );
        }
        const data = await response.json();
        setProduct(data);
        setSelectedSize(data.sizes?.[0] || "");
        setSelectedColor(data.colors?.[0] || "");

        // Fetch related products
        const relatedResponse = await fetch(
          `/api/products?category=${data.category}`,
        );
        if (relatedResponse.ok) {
          const allProducts = await relatedResponse.json();
          const related = allProducts
            .filter((p) => p.id !== data.id)
            .slice(0, 4);
          setRelatedProducts(related);
        }
      } catch (error) {
        console.error(error);
        toast.error("Failed to load product");
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  const isWishlisted = wishlist.some((item) => item.id === product?.id);

  if (loading) {
    return (
      <div className="bg-[#0B0B0B] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#39FF14] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white/50 uppercase tracking-widest text-xs">
            Loading...
          </p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="bg-[#0B0B0B] min-h-screen flex items-center justify-center">
        <h1 className="text-4xl font-black uppercase tracking-tighter">
          Gear Not Found
        </h1>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor);
    toast.success(`${product.name} added to bag`);
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product);
    if (!isWishlisted) {
      toast.success(`${product.name} added to wishlist`);
    }
  };

  return (
    <div className="bg-[#0B0B0B] min-h-screen pb-24">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex items-center space-x-2 text-[10px] uppercase tracking-widest text-white/30">
        <a href="/" className="hover:text-[#39FF14] transition-colors">
          Home
        </a>
        <ChevronRight size={10} />
        <a href="/shop" className="hover:text-[#39FF14] transition-colors">
          Shop
        </a>
        <ChevronRight size={10} />
        <span className="text-white/60">{product.name}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        {/* Left Column: Image Gallery */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div className="aspect-[3/4] overflow-hidden bg-white/5 border border-white/10 group">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="aspect-square bg-white/5 border border-white/10 overflow-hidden cursor-pointer group"
              >
                <img
                  src={product.image}
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-opacity"
                  alt="Thumbnail"
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <div className="mb-8">
            <span className="text-[#39FF14] text-xs font-black uppercase tracking-[0.3em] mb-4 block">
              {product.collection}
            </span>
            <h1 className="text-5xl font-black tracking-tighter uppercase mb-4 leading-none">
              {product.name}
            </h1>
            <div className="flex items-center space-x-6 mb-6">
              <span className="text-3xl font-black">${product.price}</span>
              <div className="flex items-center space-x-2 border-l border-white/10 pl-6">
                <div className="flex text-[#39FF14]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      fill={
                        i < Math.floor(product.rating) ? "currentColor" : "none"
                      }
                    />
                  ))}
                </div>
                <span className="text-xs text-white/30 font-bold tracking-widest uppercase">
                  ({product.reviews} Reviews)
                </span>
              </div>
            </div>
            <p className="text-white/60 leading-relaxed text-sm max-w-lg">
              {product.description}
            </p>
          </div>

          {/* Selectors */}
          <div className="space-y-8 mb-12">
            {/* Color */}
            <div>
              <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-4">
                Color: <span className="text-[#39FF14]">{selectedColor}</span>
              </h4>
              <div className="flex space-x-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest border transition-all ${
                      selectedColor === color
                        ? "bg-white text-black border-white"
                        : "border-white/10 text-white/50 hover:border-white"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div>
              <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-4">
                Size: <span className="text-[#39FF14]">{selectedSize}</span>
              </h4>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 flex items-center justify-center text-xs font-black uppercase tracking-widest border transition-all ${
                      selectedSize === size
                        ? "bg-[#39FF14] text-black border-[#39FF14]"
                        : "border-white/10 text-white/50 hover:border-white"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-4">
                Quantity
              </h4>
              <div className="flex items-center space-x-4">
                <div className="flex items-center border border-white/10">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-3 hover:text-[#39FF14] transition-colors border-r border-white/10"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-12 text-center font-black text-sm">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-3 hover:text-[#39FF14] transition-colors border-l border-white/10"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-[#39FF14] text-black font-black uppercase tracking-[0.2em] py-5 flex items-center justify-center hover:bg-white transition-colors"
            >
              <ShoppingBag size={20} className="mr-3" />
              Add to Bag
            </button>
            <button
              onClick={handleToggleWishlist}
              className={`px-10 py-5 border ${isWishlisted ? "bg-white text-black border-white" : "border-white/10 text-white hover:border-white"} font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center`}
            >
              <Heart
                size={20}
                className={
                  isWishlisted ? "fill-[#39FF14] text-[#39FF14] mr-3" : "mr-3"
                }
              />
              {isWishlisted ? "Wishlisted" : "Wishlist"}
            </button>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-12 border-t border-white/10">
            <div className="flex items-center space-x-3">
              <Truck size={18} className="text-[#39FF14]" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/50 leading-tight">
                Fast Worldwide <br />
                Shipping
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <RefreshCw size={18} className="text-[#39FF14]" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/50 leading-tight">
                Easy 30-Day <br />
                Returns
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <ShieldCheck size={18} className="text-[#39FF14]" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/50 leading-tight">
                100% Secure <br />
                Checkout
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tabs Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 border-t border-white/10 mb-24">
        <div className="flex space-x-12 mb-12">
          {["description", "specifications", "reviews"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-8 text-xs font-black uppercase tracking-[0.3em] border-t-2 transition-all ${
                activeTab === tab
                  ? "border-[#39FF14] text-white"
                  : "border-transparent text-white/30 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="max-w-3xl">
          {activeTab === "description" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <p className="text-white/60 leading-loose text-sm">
                {product.description}
              </p>
              <p className="text-white/60 leading-loose text-sm">
                Every piece from the EXIT Collection is engineered for both
                durability and aesthetic impact. We source the finest materials
                to ensure each garment stands up to the rigors of urban life
                while maintaining its premium look and feel.
              </p>
            </motion.div>
          )}
          {activeTab === "specifications" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {product.specs.map((spec) => (
                <div
                  key={spec}
                  className="flex items-center justify-between py-4 border-b border-white/5"
                >
                  <span className="text-xs text-white font-bold tracking-widest uppercase">
                    {spec.split(" ")[1] || "Material"}
                  </span>
                  <span className="text-xs text-white/50 font-medium">
                    {spec}
                  </span>
                </div>
              ))}
            </motion.div>
          )}
          {activeTab === "reviews" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-black uppercase tracking-tighter">
                  Customer Feedback
                </h3>
                <button className="text-[#39FF14] text-xs font-black uppercase tracking-widest hover:underline">
                  Write a Review
                </button>
              </div>
              {[1, 2].map((i) => (
                <div key={i} className="space-y-4 border-b border-white/5 pb-8">
                  <div className="flex justify-between items-center">
                    <div className="flex text-[#39FF14]">
                      {[...Array(5)].map((_, star) => (
                        <Star key={star} size={10} fill="currentColor" />
                      ))}
                    </div>
                    <span className="text-[10px] text-white/30 uppercase tracking-widest">
                      Oct 24, 2026
                    </span>
                  </div>
                  <h5 className="text-white font-bold uppercase tracking-widest text-xs">
                    James R. - Verified Buyer
                  </h5>
                  <p className="text-white/50 text-sm leading-relaxed">
                    Absolutely incredible quality. The weight of the fabric is
                    just right and the fit is perfectly oversized without being
                    sloppy. Another win for EXIT.
                  </p>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* Related Products */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h2 className="text-3xl font-black tracking-tighter uppercase mb-12">
          Complete the <span className="text-[#39FF14]">Look</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {relatedProducts.map((p) => (
            <a key={p.id} href={`/product/${p.id}`} className="group">
              <div className="aspect-[3/4] overflow-hidden bg-white/5 border border-white/10 mb-4">
                <img
                  src={p.image}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  alt={p.name}
                />
              </div>
              <h4 className="text-white font-bold uppercase tracking-tight text-sm group-hover:text-[#39FF14] transition-colors">
                {p.name}
              </h4>
              <p className="text-white/30 text-xs font-bold uppercase tracking-widest mt-1">
                ${p.price}
              </p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
