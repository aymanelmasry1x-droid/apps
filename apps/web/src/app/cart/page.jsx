"use client";
import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShoppingBag,
  Trash2,
  Minus,
  Plus,
  ArrowRight,
  Truck,
  ShieldCheck,
  Heart,
} from "lucide-react";
import { useStore } from "../../store/useStore";
import { toast } from "sonner";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, toggleWishlist, wishlist } =
    useStore();

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal + shipping;

  const handleRemove = (item) => {
    removeFromCart(item.id, item.selectedSize, item.selectedColor);
    toast.error(`${item.name} removed from bag`);
  };

  const handleMoveToWishlist = (item) => {
    toggleWishlist(item);
    removeFromCart(item.id, item.selectedSize, item.selectedColor);
    toast.success(`${item.name} moved to wishlist`);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-8">
          <ShoppingBag size={40} className="text-white/20" />
        </div>
        <h1 className="text-4xl font-black uppercase tracking-tighter mb-4 text-center">
          Your Bag is Empty
        </h1>
        <p className="text-white/50 mb-10 text-center max-w-md">
          Looks like you haven't added any gear to your exit list yet. Start
          exploring the archive now.
        </p>
        <a
          href="/shop"
          className="px-12 py-5 bg-[#39FF14] text-black font-black uppercase tracking-widest hover:bg-white transition-all duration-300"
        >
          Start Shopping
        </a>
      </div>
    );
  }

  return (
    <div className="bg-[#0B0B0B] min-h-screen py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-16">
          Your <span className="text-[#39FF14]">Exit Bag</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-8">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-6 p-6 bg-white/5 border border-white/10 group"
                >
                  <div className="w-32 h-40 overflow-hidden bg-black flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>

                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-[#39FF14] text-[10px] font-black uppercase tracking-widest">
                          {item.collection}
                        </p>
                        <h3 className="text-white font-bold text-lg uppercase tracking-tight">
                          {item.name}
                        </h3>
                        <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mt-1">
                          Size: {item.selectedSize} • Color:{" "}
                          {item.selectedColor}
                        </p>
                      </div>
                      <span className="text-xl font-black">${item.price}</span>
                    </div>

                    <div className="flex items-center justify-between pt-4">
                      <div className="flex items-center border border-white/10 bg-black/40">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.selectedSize,
                              item.selectedColor,
                              item.quantity - 1,
                            )
                          }
                          className="p-2 hover:text-[#39FF14] transition-colors border-r border-white/10"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-10 text-center font-bold text-sm">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.selectedSize,
                              item.selectedColor,
                              item.quantity + 1,
                            )
                          }
                          className="p-2 hover:text-[#39FF14] transition-colors border-l border-white/10"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <div className="flex items-center space-x-4">
                        <button
                          onClick={() => handleMoveToWishlist(item)}
                          className="text-white/30 hover:text-white transition-colors"
                          title="Move to wishlist"
                        >
                          <Heart size={18} />
                        </button>
                        <button
                          onClick={() => handleRemove(item)}
                          className="text-white/30 hover:text-red-500 transition-colors"
                          title="Remove from cart"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white/5 border border-white/10 p-8 sticky top-32">
              <h2 className="text-2xl font-black uppercase tracking-tighter mb-8">
                Order Summary
              </h2>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-white/50 uppercase tracking-widest font-bold">
                    Subtotal
                  </span>
                  <span className="font-black">${subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/50 uppercase tracking-widest font-bold">
                    Estimated Shipping
                  </span>
                  <span className="font-black text-[#39FF14]">
                    {shipping === 0 ? "FREE" : `$${shipping}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-[10px] text-white/30 text-right uppercase tracking-widest">
                    Free shipping on orders over $150
                  </p>
                )}
                <div className="h-px bg-white/10 my-4" />
                <div className="flex justify-between items-end">
                  <span className="text-white font-black text-lg uppercase tracking-tighter">
                    Total
                  </span>
                  <span className="text-[#39FF14] font-black text-3xl tracking-tighter">
                    ${total}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <a
                  href="/checkout"
                  className="w-full bg-[#39FF14] text-black font-black uppercase tracking-widest py-5 flex items-center justify-center hover:bg-white transition-all group"
                >
                  Checkout{" "}
                  <ArrowRight
                    size={20}
                    className="ml-2 group-hover:translate-x-1 transition-transform"
                  />
                </a>

                <div className="relative pt-4">
                  <input
                    type="text"
                    placeholder="PROMO CODE"
                    className="w-full bg-transparent border-b border-white/10 py-3 text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-[#39FF14] transition-colors"
                  />
                  <button className="absolute right-0 top-6 text-[10px] font-black text-[#39FF14] uppercase hover:text-white transition-colors">
                    Apply
                  </button>
                </div>
              </div>

              <div className="mt-12 space-y-6 pt-8 border-t border-white/10">
                <div className="flex items-center space-x-4">
                  <Truck size={20} className="text-[#39FF14]" />
                  <p className="text-[10px] text-white/50 font-bold uppercase tracking-widest">
                    Fast worldwide logistics
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <ShieldCheck size={20} className="text-[#39FF14]" />
                  <p className="text-[10px] text-white/50 font-bold uppercase tracking-widest">
                    Advanced encryption checkout
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
