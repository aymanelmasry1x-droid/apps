"use client";
import React, { useState } from "react";
import { motion } from "motion/react";
import {
  ShieldCheck,
  Truck,
  CreditCard,
  Lock,
  ChevronRight,
  CheckCircle,
} from "lucide-react";
import { useStore } from "../../store/useStore";
import { toast } from "sonner";

export default function CheckoutPage() {
  const { cart, clearCart } = useStore();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postalCode: "",
    paymentMethod: "credit-card",
  });

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal + shipping;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setStep(3);
    clearCart();
    toast.success("Order placed successfully!");
  };

  if (cart.length === 0 && step !== 3) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-20">
        <h1 className="text-4xl font-black uppercase tracking-tighter mb-8">
          No Items to Checkout
        </h1>
        <a
          href="/shop"
          className="px-10 py-4 bg-[#39FF14] text-black font-black uppercase tracking-widest hover:bg-white transition-colors"
        >
          Return to Shop
        </a>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-20 px-4 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-[#39FF14] rounded-full flex items-center justify-center mb-8"
        >
          <CheckCircle size={48} className="text-black" />
        </motion.div>
        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4">
          EXIT <span className="text-[#39FF14]">CONFIRMED</span>
        </h1>
        <p className="text-white/50 mb-12 max-w-md">
          Your order #EXIT-88492 has been processed. Check your email for
          tracking details soon. Welcome to the archive.
        </p>
        <a
          href="/"
          className="px-12 py-5 bg-white text-black font-black uppercase tracking-widest hover:bg-[#39FF14] transition-colors"
        >
          Back to Home
        </a>
      </div>
    );
  }

  return (
    <div className="bg-[#0B0B0B] min-h-screen py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Left Column: Form */}
        <div className="space-y-12">
          <div className="flex items-center space-x-4 mb-12">
            <span
              className={`text-xl font-black ${step >= 1 ? "text-[#39FF14]" : "text-white/20"}`}
            >
              01 Shipping
            </span>
            <ChevronRight size={16} className="text-white/10" />
            <span
              className={`text-xl font-black ${step >= 2 ? "text-[#39FF14]" : "text-white/20"}`}
            >
              02 Payment
            </span>
          </div>

          <form className="space-y-10">
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="space-y-4">
                  <h3 className="text-sm font-black uppercase tracking-widest text-white/30 mb-6">
                    Contact Information
                  </h3>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border border-white/10 py-4 px-6 text-sm focus:outline-none focus:border-[#39FF14] transition-colors"
                  />
                </div>

                <div className="space-y-4 pt-8">
                  <h3 className="text-sm font-black uppercase tracking-widest text-white/30 mb-6">
                    Shipping Address
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name"
                      required
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 py-4 px-6 text-sm focus:outline-none focus:border-[#39FF14] transition-colors"
                    />
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last Name"
                      required
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 py-4 px-6 text-sm focus:outline-none focus:border-[#39FF14] transition-colors"
                    />
                  </div>
                  <input
                    type="text"
                    name="address"
                    placeholder="Street Address"
                    required
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border border-white/10 py-4 px-6 text-sm focus:outline-none focus:border-[#39FF14] transition-colors"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="city"
                      placeholder="City"
                      required
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 py-4 px-6 text-sm focus:outline-none focus:border-[#39FF14] transition-colors"
                    />
                    <input
                      type="text"
                      name="postalCode"
                      placeholder="Postal Code"
                      required
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      className="w-full bg-white/5 border border-white/10 py-4 px-6 text-sm focus:outline-none focus:border-[#39FF14] transition-colors"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full py-5 bg-[#39FF14] text-black font-black uppercase tracking-widest hover:bg-white transition-colors mt-8"
                >
                  Continue to Payment
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-8"
              >
                <h3 className="text-sm font-black uppercase tracking-widest text-white/30 mb-6">
                  Payment Method
                </h3>

                <div className="space-y-4">
                  {[
                    {
                      id: "credit-card",
                      name: "Credit Card",
                      icon: <CreditCard size={20} />,
                    },
                    { id: "paypal", name: "PayPal", icon: <Lock size={20} /> },
                    {
                      id: "cod",
                      name: "Cash on Delivery",
                      icon: <Truck size={20} />,
                    },
                  ].map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          paymentMethod: method.id,
                        }))
                      }
                      className={`w-full flex items-center justify-between p-6 border transition-all ${
                        formData.paymentMethod === method.id
                          ? "bg-[#39FF14]/5 border-[#39FF14] text-white"
                          : "bg-white/5 border-white/10 text-white/50"
                      }`}
                    >
                      <div className="flex items-center space-x-4">
                        {method.icon}
                        <span className="font-bold uppercase tracking-widest text-xs">
                          {method.name}
                        </span>
                      </div>
                      <div
                        className={`w-4 h-4 rounded-full border-2 ${formData.paymentMethod === method.id ? "border-[#39FF14] bg-[#39FF14]" : "border-white/20"}`}
                      />
                    </button>
                  ))}
                </div>

                {formData.paymentMethod === "credit-card" && (
                  <div className="space-y-4 pt-4">
                    <input
                      type="text"
                      placeholder="Card Number"
                      className="w-full bg-white/5 border border-white/10 py-4 px-6 text-sm focus:outline-none focus:border-[#39FF14] transition-colors"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-full bg-white/5 border border-white/10 py-4 px-6 text-sm focus:outline-none focus:border-[#39FF14] transition-colors"
                      />
                      <input
                        type="text"
                        placeholder="CVV"
                        className="w-full bg-white/5 border border-white/10 py-4 px-6 text-sm focus:outline-none focus:border-[#39FF14] transition-colors"
                      />
                    </div>
                  </div>
                )}

                <div className="flex gap-4 mt-8">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-1/3 py-5 border border-white/10 text-white font-black uppercase tracking-widest hover:bg-white/5 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    onClick={handlePlaceOrder}
                    className="flex-1 py-5 bg-[#39FF14] text-black font-black uppercase tracking-widest hover:bg-white transition-colors"
                  >
                    Place Order
                  </button>
                </div>
              </motion.div>
            )}
          </form>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:block">
          <div className="bg-white/5 border border-white/10 p-8 sticky top-32">
            <h2 className="text-2xl font-black uppercase tracking-tighter mb-8">
              Summary
            </h2>

            <div className="max-h-[400px] overflow-y-auto mb-8 space-y-4 pr-2">
              {cart.map((item) => (
                <div
                  key={`${item.id}-${item.selectedSize}`}
                  className="flex items-center space-x-4"
                >
                  <div className="w-16 h-20 bg-black flex-shrink-0">
                    <img
                      src={item.image}
                      className="w-full h-full object-cover grayscale"
                      alt={item.name}
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[10px] font-black uppercase tracking-widest truncate">
                      {item.name}
                    </h4>
                    <p className="text-[10px] text-white/30 uppercase tracking-widest">
                      {item.selectedSize} • {item.quantity} units
                    </p>
                    <p className="text-xs font-black mt-1">
                      ${item.price * item.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-8 border-t border-white/10">
              <div className="flex justify-between text-xs">
                <span className="text-white/50 uppercase tracking-[0.2em] font-bold">
                  Subtotal
                </span>
                <span className="font-black">${subtotal}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-white/50 uppercase tracking-[0.2em] font-bold">
                  Shipping
                </span>
                <span className="font-black text-[#39FF14]">
                  {shipping === 0 ? "FREE" : `$${shipping}`}
                </span>
              </div>
              <div className="flex justify-between items-end pt-4">
                <span className="text-white font-black text-lg uppercase tracking-tighter">
                  Total
                </span>
                <span className="text-[#39FF14] font-black text-3xl tracking-tighter">
                  ${total}
                </span>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10 flex items-center justify-center space-x-2 text-white/30">
              <Lock size={14} />
              <span className="text-[10px] font-black uppercase tracking-widest">
                Secure 256-bit SSL Encrypted
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
