"use client";
import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowRight, ShoppingBag, Layers } from "lucide-react";
import { toast } from "sonner";

export default function CollectionsPage() {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCollections() {
      try {
        setLoading(true);
        const response = await fetch("/api/collections");
        if (!response.ok) {
          throw new Error(
            `Failed to fetch collections: [${response.status}] ${response.statusText}`,
          );
        }
        const data = await response.json();
        setCollections(data);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load collections");
      } finally {
        setLoading(false);
      }
    }
    fetchCollections();
  }, []);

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

  return (
    <div className="bg-[#0B0B0B] min-h-screen pt-12 pb-24">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-16">
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase mb-6 leading-none">
          The <span className="text-[#39FF14]">Chapters</span>
        </h1>
        <p className="text-white/50 max-w-xl text-lg">
          Every drop is a new chapter in the exit story. Explore our thematic
          seasonal collections.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-24">
        {collections.map((col, idx) => (
          <motion.div
            key={col.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={`flex flex-col ${idx % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"} gap-12 items-center`}
          >
            {/* Image */}
            <div className="w-full md:w-1/2 aspect-[16/9] md:aspect-square overflow-hidden border border-white/10 group">
              <img
                src={col.image}
                alt={col.name}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
              />
            </div>

            {/* Info */}
            <div className="w-full md:w-1/2 space-y-8 text-center md:text-left">
              <div className="space-y-4">
                <div className="flex items-center justify-center md:justify-start space-x-3 text-[#39FF14]">
                  <Layers size={16} />
                  <span className="text-xs font-black uppercase tracking-[0.3em]">
                    Drop 00{idx + 1}
                  </span>
                </div>
                <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">
                  {col.name}
                </h2>
                <p className="text-white/50 leading-relaxed text-sm max-w-md mx-auto md:mx-0">
                  Exploration of the {col.name.toLowerCase()} aesthetic,
                  combining technical performance with high-end streetwear
                  sensibilities.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <a
                  href={`/shop?collection=${col.name}`}
                  className="px-10 py-5 bg-[#39FF14] text-black font-black uppercase tracking-widest text-xs hover:bg-white transition-colors flex items-center justify-center group"
                >
                  Shop Collection{" "}
                  <ArrowRight
                    size={16}
                    className="ml-2 group-hover:translate-x-1 transition-transform"
                  />
                </a>
                <button className="px-10 py-5 border border-white/10 text-white font-black uppercase tracking-widest text-xs hover:bg-white/5 transition-colors">
                  Lookbook
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Stats/Philosophy Section */}
      <section className="mt-32 py-24 bg-white/5 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div>
            <p className="text-5xl font-black tracking-tighter text-[#39FF14] mb-2">
              12+
            </p>
            <p className="text-xs font-black uppercase tracking-widest text-white/30">
              Total Drops
            </p>
          </div>
          <div>
            <p className="text-5xl font-black tracking-tighter text-[#39FF14] mb-2">
              50k
            </p>
            <p className="text-xs font-black uppercase tracking-widest text-white/30">
              Exit Members
            </p>
          </div>
          <div>
            <p className="text-5xl font-black tracking-tighter text-[#39FF14] mb-2">
              24
            </p>
            <p className="text-xs font-black uppercase tracking-widest text-white/30">
              Countries
            </p>
          </div>
          <div>
            <p className="text-5xl font-black tracking-tighter text-[#39FF14] mb-2">
              ∞
            </p>
            <p className="text-xs font-black uppercase tracking-widest text-white/30">
              Bold Identity
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
