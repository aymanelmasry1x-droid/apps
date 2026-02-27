"use client";
import React, { useState } from "react";
import { motion } from "motion/react";
import {
  User,
  Package,
  Settings,
  LogOut,
  ChevronRight,
  Mail,
  Lock,
  UserPlus,
} from "lucide-react";

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const orderHistory = [
    { id: "EXIT-88492", date: "Oct 12, 2026", total: 205, status: "Delivered" },
    { id: "EXIT-77210", date: "Aug 24, 2026", total: 85, status: "Shipped" },
  ];

  if (isLoggedIn) {
    return (
      <div className="bg-[#0B0B0B] min-h-screen py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
          {/* Sidebar */}
          <div className="w-full md:w-64 space-y-2">
            <h1 className="text-3xl font-black uppercase tracking-tighter mb-8">
              Dashboard
            </h1>
            <button className="w-full flex items-center justify-between p-4 bg-[#39FF14] text-black font-black uppercase tracking-widest text-xs group">
              <div className="flex items-center space-x-3">
                <Package size={18} />
                <span>Orders</span>
              </div>
              <ChevronRight size={16} />
            </button>
            <button className="w-full flex items-center justify-between p-4 text-white/50 hover:text-white font-black uppercase tracking-widest text-xs group transition-colors">
              <div className="flex items-center space-x-3">
                <User size={18} />
                <span>Profile</span>
              </div>
              <ChevronRight
                size={16}
                className="opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </button>
            <button className="w-full flex items-center justify-between p-4 text-white/50 hover:text-white font-black uppercase tracking-widest text-xs group transition-colors">
              <div className="flex items-center space-x-3">
                <Settings size={18} />
                <span>Settings</span>
              </div>
              <ChevronRight
                size={16}
                className="opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </button>
            <button
              onClick={() => setIsLoggedIn(false)}
              className="w-full flex items-center justify-between p-4 text-red-500 font-black uppercase tracking-widest text-xs group transition-colors"
            >
              <div className="flex items-center space-x-3">
                <LogOut size={18} />
                <span>Sign Out</span>
              </div>
            </button>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-12">
              Order <span className="text-[#39FF14]">History</span>
            </h2>
            <div className="space-y-4">
              {orderHistory.map((order) => (
                <div
                  key={order.id}
                  className="p-8 bg-white/5 border border-white/10 flex flex-col sm:flex-row justify-between items-center gap-6 group hover:border-[#39FF14]/30 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-8">
                    <div>
                      <p className="text-white/30 text-[10px] font-black uppercase tracking-widest mb-1">
                        Order ID
                      </p>
                      <p className="text-white font-bold uppercase tracking-widest text-sm">
                        {order.id}
                      </p>
                    </div>
                    <div>
                      <p className="text-white/30 text-[10px] font-black uppercase tracking-widest mb-1">
                        Date
                      </p>
                      <p className="text-white font-bold uppercase tracking-widest text-sm">
                        {order.date}
                      </p>
                    </div>
                    <div>
                      <p className="text-white/30 text-[10px] font-black uppercase tracking-widest mb-1">
                        Status
                      </p>
                      <p
                        className={`text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 inline-block ${order.status === "Delivered" ? "bg-[#39FF14] text-black" : "bg-white/10 text-white"}`}
                      >
                        {order.status}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black tracking-tighter">
                      ${order.total}
                    </p>
                    <button className="text-[#39FF14] text-[10px] font-black uppercase tracking-widest mt-2 hover:underline">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0B0B0B] min-h-screen py-24 px-4 flex items-center justify-center">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-6xl font-black tracking-tighter uppercase">
            Join the <br />
            <span className="text-[#39FF14]">Exit</span> List
          </h1>
          <p className="text-white/50 text-sm uppercase tracking-widest">
            Access exclusive drops and order history.
          </p>
        </div>

        <div className="flex border-b border-white/10 mb-8">
          <button
            onClick={() => setActiveTab("login")}
            className={`flex-1 py-4 text-xs font-black uppercase tracking-widest transition-all ${activeTab === "login" ? "text-[#39FF14] border-b-2 border-[#39FF14]" : "text-white/30"}`}
          >
            Sign In
          </button>
          <button
            onClick={() => setActiveTab("register")}
            className={`flex-1 py-4 text-xs font-black uppercase tracking-widest transition-all ${activeTab === "register" ? "text-[#39FF14] border-b-2 border-[#39FF14]" : "text-white/30"}`}
          >
            Create Account
          </button>
        </div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {activeTab === "login" ? (
            <div className="space-y-4">
              <div className="relative">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
                  size={18}
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full bg-white/5 border border-white/10 py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-[#39FF14] transition-colors"
                />
              </div>
              <div className="relative">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
                  size={18}
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full bg-white/5 border border-white/10 py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-[#39FF14] transition-colors"
                />
              </div>
              <button
                onClick={() => setIsLoggedIn(true)}
                className="w-full py-5 bg-[#39FF14] text-black font-black uppercase tracking-widest hover:bg-white transition-colors mt-4"
              >
                Sign In
              </button>
              <button className="w-full text-[10px] text-white/30 font-black uppercase tracking-widest hover:text-white transition-colors">
                Forgot Password?
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  className="w-full bg-white/5 border border-white/10 py-4 px-4 text-sm focus:outline-none focus:border-[#39FF14] transition-colors"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="w-full bg-white/5 border border-white/10 py-4 px-4 text-sm focus:outline-none focus:border-[#39FF14] transition-colors"
                />
              </div>
              <div className="relative">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
                  size={18}
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full bg-white/5 border border-white/10 py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-[#39FF14] transition-colors"
                />
              </div>
              <div className="relative">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
                  size={18}
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full bg-white/5 border border-white/10 py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-[#39FF14] transition-colors"
                />
              </div>
              <button className="w-full py-5 bg-[#39FF14] text-black font-black uppercase tracking-widest hover:bg-white transition-colors mt-4 flex items-center justify-center">
                <UserPlus size={18} className="mr-3" />
                Join Now
              </button>
              <p className="text-[10px] text-white/30 text-center uppercase tracking-widest pt-4">
                By joining, you agree to our Terms of Service.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
