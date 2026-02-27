import React from "react";
import {
  Instagram,
  Twitter,
  Facebook,
  Youtube,
  ArrowUpRight,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const exploreLinks = [
    "New Arrivals",
    "Best Sellers",
    "Collections",
    "Limited Drops",
    "Accessories",
  ];
  const supportLinks = [
    { name: "Shipping Policy", href: "#" },
    { name: "Returns & Exchanges", href: "#" },
    { name: "Size Guide", href: "#" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <footer className="bg-[#0B0B0B] border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        {/* Brand Column */}
        <div className="space-y-6">
          <a href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-[#39FF14] flex items-center justify-center rotate-45">
              <span className="text-black font-black text-lg -rotate-45">
                E
              </span>
            </div>
            <span className="text-white font-black text-xl tracking-tighter">
              EXIT
            </span>
          </a>
          <p className="text-white/50 text-sm leading-relaxed max-w-xs">
            Premium Streetwear designed to disrupt. Your exit from the ordinary
            starts here. Bold identity, urban culture, and exclusive drops.
          </p>
          <div className="flex space-x-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-[#39FF14] hover:border-[#39FF14] transition-all"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-[#39FF14] hover:border-[#39FF14] transition-all"
            >
              <Twitter size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-[#39FF14] hover:border-[#39FF14] transition-all"
            >
              <Facebook size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">
            Explore
          </h4>
          <ul className="space-y-4">
            {exploreLinks.map((item) => (
              <li key={item}>
                <a
                  href="/shop"
                  className="text-white/50 hover:text-white text-sm transition-colors flex items-center group"
                >
                  {item}
                  <ArrowUpRight
                    size={12}
                    className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">
            Support
          </h4>
          <ul className="space-y-4">
            {supportLinks.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="text-white/50 hover:text-white text-sm transition-colors"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-6">
          <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">
            Newsletter
          </h4>
          <p className="text-white/50 text-sm">
            Join the exit list for exclusive early access to drops.
          </p>
          <form className="relative">
            <input
              type="email"
              placeholder="Email address"
              className="w-full bg-white/5 border border-white/10 rounded-none py-4 px-6 text-white text-sm focus:outline-none focus:border-[#39FF14] transition-colors"
            />
            <button
              type="submit"
              className="absolute right-2 top-2 bottom-2 px-4 bg-[#39FF14] text-black font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <p className="text-white/30 text-xs">
          © {currentYear} EXIT STORE. ALL RIGHTS RESERVED.
        </p>
        <div className="flex space-x-6 text-white/30 text-xs uppercase tracking-widest">
          <a href="#" className="hover:text-white transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
