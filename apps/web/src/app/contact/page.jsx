"use client";
import React from "react";
import { motion } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Twitter,
  Facebook,
  ArrowRight,
  MessageSquare,
} from "lucide-react";
import { toast } from "sonner";

export default function ContactPage() {
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Transmission received. We will contact you shortly.");
  };

  return (
    <div className="bg-[#0B0B0B] min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase mb-6">
          Connect <span className="text-[#39FF14]">Archive</span>
        </h1>
        <p className="text-white/50 max-w-xl text-lg mb-16 uppercase tracking-widest font-bold">
          Initiate direct transmission with the EXIT team.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Form */}
          <div className="space-y-12">
            <div className="space-y-4">
              <h3 className="text-sm font-black uppercase tracking-[0.3em] text-[#39FF14]">
                Transmission Form
              </h3>
              <h2 className="text-4xl font-black tracking-tighter uppercase">
                Send a Message
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Subject Name"
                  required
                  className="w-full bg-white/5 border border-white/10 py-4 px-6 text-sm focus:outline-none focus:border-[#39FF14] transition-colors"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  className="w-full bg-white/5 border border-white/10 py-4 px-6 text-sm focus:outline-none focus:border-[#39FF14] transition-colors"
                />
              </div>
              <select className="w-full bg-white/5 border border-white/10 py-4 px-6 text-sm focus:outline-none focus:border-[#39FF14] transition-colors text-white/50">
                <option>General Inquiry</option>
                <option>Order Support</option>
                <option>Wholesale</option>
                <option>Press / Media</option>
              </select>
              <textarea
                rows="6"
                placeholder="Transmission Content..."
                required
                className="w-full bg-white/5 border border-white/10 py-4 px-6 text-sm focus:outline-none focus:border-[#39FF14] transition-colors resize-none"
              ></textarea>
              <button
                type="submit"
                className="w-full py-5 bg-[#39FF14] text-black font-black uppercase tracking-widest hover:bg-white transition-all flex items-center justify-center group"
              >
                Send Transmission{" "}
                <ArrowRight
                  size={20}
                  className="ml-2 group-hover:translate-x-1 transition-transform"
                />
              </button>
            </form>
          </div>

          {/* Contact Info & Map */}
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-white/5 border border-white/10 space-y-4">
                <Mail className="text-[#39FF14]" size={24} />
                <h4 className="text-white font-black uppercase tracking-widest text-xs">
                  Email
                </h4>
                <p className="text-white/50 text-sm">
                  transmissions@exitstore.com
                </p>
              </div>
              <div className="p-8 bg-white/5 border border-white/10 space-y-4">
                <Phone className="text-[#39FF14]" size={24} />
                <h4 className="text-white font-black uppercase tracking-widest text-xs">
                  Phone
                </h4>
                <p className="text-white/50 text-sm">+44 20 7946 0958</p>
              </div>
              <div className="p-8 bg-white/5 border border-white/10 space-y-4">
                <MapPin className="text-[#39FF14]" size={24} />
                <h4 className="text-white font-black uppercase tracking-widest text-xs">
                  Headquarters
                </h4>
                <p className="text-white/50 text-sm">
                  Shoreditch High St, <br />
                  London E1 6JJ, UK
                </p>
              </div>
              <div className="p-8 bg-white/5 border border-white/10 space-y-4">
                <MessageSquare className="text-[#39FF14]" size={24} />
                <h4 className="text-white font-black uppercase tracking-widest text-xs">
                  Live Chat
                </h4>
                <p className="text-white/50 text-sm">
                  Mon - Fri: 09:00 - 18:00 GMT
                </p>
              </div>
            </div>

            {/* Social Connect */}
            <div className="space-y-6 pt-12 border-t border-white/10">
              <h4 className="text-white font-black uppercase tracking-[0.3em] text-xs">
                Social Presence
              </h4>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#39FF14] hover:border-[#39FF14] transition-all"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#39FF14] hover:border-[#39FF14] transition-all"
                >
                  <Twitter size={20} />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#39FF14] hover:border-[#39FF14] transition-all"
                >
                  <Facebook size={20} />
                </a>
              </div>
            </div>

            {/* Simple Map Placeholder */}
            <div className="h-[300px] w-full bg-white/5 border border-white/10 relative overflow-hidden group">
              <div className="absolute inset-0 opacity-40 grayscale group-hover:grayscale-0 transition-all duration-1000">
                <img
                  src="https://images.pexels.com/photos/1612351/pexels-photo-1612351.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  className="w-full h-full object-cover"
                  alt="Map Location"
                />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 bg-[#39FF14] rounded-full ping-animation absolute opacity-20" />
                <div className="w-4 h-4 bg-[#39FF14] rounded-full shadow-[0_0_20px_#39FF14] relative z-10" />
              </div>
              <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md border border-white/10 px-4 py-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-white">
                  EXIT STORE LONDON HQ
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes ping {
          0% { transform: scale(1); opacity: 0.2; }
          75%, 100% { transform: scale(2); opacity: 0; }
        }
        .ping-animation {
          animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
      `}</style>
    </div>
  );
}
