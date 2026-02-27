"use client";
import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { useStore } from "../../store/useStore";
import { toast } from "sonner";

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useStore();

  const handleMoveToCart = (product) => {
    addToCart(product, product.sizes[0], product.colors[0]);
    toggleWishlist(product);
    toast.success(`${product.name} moved to bag`);
  };

  const handleRemove = (product) => {
    toggleWishlist(product);
    toast.error(`${product.name} removed from wishlist`);
  };

  if (wishlist.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-8">
          <Heart size={40} className="text-white/20" />
        </div>
        <h1 className="text-4xl font-black uppercase tracking-tighter mb-4 text-center">
          Your Wishlist is Empty
        </h1>
        <p className="text-white/50 mb-10 text-center max-w-md">
          Save your favorite pieces for later. When you're ready to exit the
          ordinary, they'll be waiting here.
        </p>
        <a
          href="/shop"
          className="px-12 py-5 bg-[#39FF14] text-black font-black uppercase tracking-widest hover:bg-white transition-all duration-300"
        >
          Explore Archive
        </a>
      </div>
    );
  }

  return (
    <div className="bg-[#0B0B0B] min-h-screen py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-16">
          Saved <span className="text-[#39FF14]">Essentials</span>
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <AnimatePresence>
            {wishlist.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative"
              >
                <a href={`/product/${product.id}`}>
                  <div className="relative aspect-[3/4] overflow-hidden bg-white/5 border border-white/10 mb-6">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          handleRemove(product);
                        }}
                        className="p-2 bg-black/60 text-white hover:text-red-500 transition-colors backdrop-blur-md"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </a>

                <div className="space-y-4">
                  <div>
                    <p className="text-white/30 text-[10px] uppercase tracking-[0.3em]">
                      {product.category}
                    </p>
                    <h3 className="text-white font-bold text-lg tracking-tight uppercase">
                      {product.name}
                    </h3>
                    <p className="text-white font-black">${product.price}</p>
                  </div>

                  <button
                    onClick={() => handleMoveToCart(product)}
                    className="w-full py-4 bg-[#39FF14] text-black font-black uppercase tracking-widest text-xs flex items-center justify-center hover:bg-white transition-all group"
                  >
                    <ShoppingBag size={16} className="mr-2" />
                    Move to Bag
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
