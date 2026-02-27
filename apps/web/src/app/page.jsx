"use client";
import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Zap,
  Star,
  Instagram,
} from "lucide-react";
import { toast } from "sonner";

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const [productsRes, collectionsRes] = await Promise.all([
          fetch("/api/products"),
          fetch("/api/collections"),
        ]);

        if (!productsRes.ok) {
          throw new Error(
            `Failed to fetch products: [${productsRes.status}] ${productsRes.statusText}`,
          );
        }
        if (!collectionsRes.ok) {
          throw new Error(
            `Failed to fetch collections: [${collectionsRes.status}] ${collectionsRes.statusText}`,
          );
        }

        const [productsData, collectionsData] = await Promise.all([
          productsRes.json(),
          collectionsRes.json(),
        ]);

        setFeaturedProducts(productsData.slice(0, 4)); // Featured products
        setCollections(collectionsData);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load data");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const getCategoryImage = (cat) => {
    switch (cat) {
      case "Men":
        return "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=800";
      case "Women":
        return "https://images.pexels.com/photos/1462637/pexels-photo-1462637.jpeg?auto=compress&cs=tinysrgb&w=800";
      case "Accessories":
        return "https://images.pexels.com/photos/6311650/pexels-photo-6311650.jpeg?auto=compress&cs=tinysrgb&w=800";
      default:
        return "https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=800";
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Hero Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Hero Background"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-9xl font-black tracking-tighter mb-6 leading-none"
          >
            EXIT THE <br /> <span className="text-[#39FF14]">ORDINARY</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto font-medium"
          >
            Premium Streetwear Designed to Disrupt. Bold Identity for those who
            choose their own path.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="/shop"
              className="group relative px-10 py-5 bg-[#39FF14] text-black font-black uppercase tracking-widest overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <span className="relative z-10 flex items-center">
                Shop Now{" "}
                <ArrowRight
                  size={20}
                  className="ml-2 group-hover:translate-x-1 transition-transform"
                />
              </span>
            </a>
            <a
              href="/collections"
              className="px-10 py-5 border border-white/20 text-white font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300"
            >
              Explore Collection
            </a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center">
          <span className="text-white/30 text-[10px] uppercase tracking-[0.5em] mb-4">
            Scroll
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-[#39FF14] to-transparent scroll-line" />
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-4 md:space-y-0">
          <div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-4">
              Featured <span className="text-[#39FF14]">Drops</span>
            </h2>
            <p className="text-white/50 max-w-md">
              Our latest innovation in premium fabrics and urban aesthetics.
            </p>
          </div>
          <a
            href="/shop"
            className="text-sm font-bold uppercase tracking-widest text-[#39FF14] flex items-center group"
          >
            View All Products{" "}
            <ArrowRight
              size={16}
              className="ml-2 group-hover:translate-x-1 transition-transform"
            />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {loading ? (
            <div className="col-span-full text-center text-white/50 py-10">
              Loading products...
            </div>
          ) : (
            featuredProducts.map((product) => (
              <motion.div
                key={product.id}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <a href={`/product/${product.id}`}>
                  <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-white/5 border border-white/10">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                    />
                    {product.collection === "Limited Drop" && (
                      <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-black px-2 py-1 uppercase tracking-widest">
                        Sold Out Soon
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button className="bg-[#39FF14] text-black p-4 rounded-full translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                        <ShoppingBag size={24} />
                      </button>
                    </div>
                  </div>
                  <h3 className="text-white font-black text-lg tracking-tighter group-hover:text-[#39FF14] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-white/50 text-sm font-bold">
                    ${product.price}
                  </p>
                </a>
              </motion.div>
            ))
          )}
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24 bg-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {["Men", "Women", "Accessories", "Limited Drop"].map((cat, idx) => {
              const categoryImage = getCategoryImage(cat);
              const isLarge = idx === 0 || idx === 3;
              return (
                <a
                  key={cat}
                  href={`/shop?category=${cat}`}
                  className={`relative h-[400px] overflow-hidden group ${isLarge ? "lg:col-span-2" : ""}`}
                >
                  <img
                    src={categoryImage}
                    alt={cat}
                    className="w-full h-full object-cover opacity-60 group-hover:scale-110 group-hover:opacity-100 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                  <div className="absolute bottom-8 left-8">
                    <h3 className="text-3xl font-black text-white uppercase tracking-tighter">
                      {cat}
                    </h3>
                    <p className="text-[#39FF14] text-xs font-bold uppercase tracking-[0.3em] flex items-center group-hover:translate-x-2 transition-transform">
                      Explore <ArrowRight size={14} className="ml-2" />
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why EXIT */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-[#39FF14]">
            <Zap size={32} />
          </div>
          <h4 className="text-xl font-black tracking-tighter uppercase">
            Premium Materials
          </h4>
          <p className="text-white/50 text-sm">
            High-grade cotton and custom weaves designed for longevity.
          </p>
        </div>
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-[#39FF14]">
            <Star size={32} />
          </div>
          <h4 className="text-xl font-black tracking-tighter uppercase">
            Limited Drops
          </h4>
          <p className="text-white/50 text-sm">
            Every piece is part of an exclusive series. Once it's gone, it's
            gone.
          </p>
        </div>
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-[#39FF14]">
            <Truck size={32} />
          </div>
          <h4 className="text-xl font-black tracking-tighter uppercase">
            Fast Shipping
          </h4>
          <p className="text-white/50 text-sm">
            Worldwide logistics network ensuring your gear arrives in record
            time.
          </p>
        </div>
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-[#39FF14]">
            <ShieldCheck size={32} />
          </div>
          <h4 className="text-xl font-black tracking-tighter uppercase">
            Secure Checkout
          </h4>
          <p className="text-white/50 text-sm">
            Advanced encryption for 100% safe and secure transactions.
          </p>
        </div>
      </section>

      {/* Collections Section */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-4">
            Seasonal <span className="text-[#39FF14]">Collections</span>
          </h2>
          <p className="text-white/50 max-w-md">
            Thematic escapes into the urban landscape.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {loading ? (
            <div className="col-span-full text-center text-white/50 py-10">
              Loading collections...
            </div>
          ) : (
            collections.map((col) => (
              <a
                key={col.id}
                href="/collections"
                className="group relative h-[500px] overflow-hidden border border-white/10"
              >
                <img
                  src={col.image}
                  alt={col.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                  <h3 className="text-4xl font-black text-white uppercase tracking-tighter mb-4 group-hover:scale-110 transition-transform">
                    {col.name}
                  </h3>
                  <span className="px-6 py-2 border border-white text-white text-xs font-bold uppercase tracking-widest group-hover:bg-white group-hover:text-black transition-all">
                    Explore
                  </span>
                </div>
              </a>
            ))
          )}
        </div>
      </section>

      {/* Instagram Gallery Preview */}
      <section className="py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black tracking-tighter uppercase mb-2">
            #EXITSTORE
          </h2>
          <p className="text-white/50 text-sm uppercase tracking-widest">
            Tag us to be featured
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="aspect-square relative group overflow-hidden"
            >
              <img
                src={`https://images.pexels.com/photos/${i * 1000 + 50000}/pexels-photo-${i * 1000 + 50000}.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop`}
                alt="Gallery"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer"
              />
              <div className="absolute inset-0 bg-[#39FF14]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                <Instagram size={24} className="text-white" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <style jsx global>{`
        @keyframes pulseOpacity {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        .scroll-line {
          animation: pulseOpacity 2s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
}
