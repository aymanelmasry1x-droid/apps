"use client";
import React from "react";
import { motion } from "motion/react";
import { Target, Eye, History, Users, Award } from "lucide-react";

export default function AboutPage() {
  const teamMembers = [
    { id: 1, role: "Founder / CD" },
    { id: 2, role: "Head Designer" },
    { id: 3, role: "Logistics Lead" },
    { id: 4, role: "Community Manager" },
  ];

  return (
    <div className="bg-[#0B0B0B] min-h-screen pb-24">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.pexels.com/photos/157675/fashion-men-s-individuality-black-and-white-157675.jpeg?auto=compress&cs=tinysrgb&w=1920"
          className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale"
          alt="About Hero"
        />
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-9xl font-black tracking-tighter uppercase mb-6"
          >
            Our <span className="text-[#39FF14]">Manifesto</span>
          </motion.h1>
          <p className="text-white/50 text-xl font-bold uppercase tracking-[0.3em]">
            Established 2026 • London
          </p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <div className="space-y-8">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase">
            Your Exit from the <br />
            <span className="text-[#39FF14]">Ordinary</span>
          </h2>
          <p className="text-white/60 leading-relaxed text-lg">
            EXIT was born from a simple observation: the world is increasingly
            standardized. We saw a landscape of fashion that followed rules
            rather than breaking them. We chose to exit.
          </p>
          <p className="text-white/60 leading-relaxed">
            Our brand is more than just clothing; it's a bold identity for the
            urban explorer, the disruptive creative, and those who refuse to
            blend in. We combine technical performance with high-end aesthetics
            to create gear that isn't just worn—it's lived in.
          </p>
        </div>
        <div className="aspect-square bg-white/5 border border-white/10 overflow-hidden group">
          <img
            src="https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
            alt="Philosophy"
          />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="p-12 border border-white/10 space-y-6 group hover:border-[#39FF14]/50 transition-colors">
            <Target size={40} className="text-[#39FF14]" />
            <h3 className="text-3xl font-black uppercase tracking-tighter">
              Our Mission
            </h3>
            <p className="text-white/50 leading-relaxed">
              To engineer premium streetwear that empowers individuals to
              express their unique identity and challenge the status quo through
              bold design and uncompromising quality.
            </p>
          </div>
          <div className="p-12 border border-white/10 space-y-6 group hover:border-[#39FF14]/50 transition-colors">
            <Eye size={40} className="text-[#39FF14]" />
            <h3 className="text-3xl font-black uppercase tracking-tighter">
              Our Vision
            </h3>
            <p className="text-white/50 leading-relaxed">
              To become the global standard for modern urban culture, where
              "exiting" isn't an act of leaving, but an act of arriving into
              one's true, boldest self.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-8">
        <h2 className="text-4xl font-black tracking-tighter uppercase mb-16 text-center">
          The <span className="text-[#39FF14]">Evolution</span>
        </h2>
        <div className="space-y-12 relative before:absolute before:left-1/2 before:w-px before:h-full before:bg-white/10 before:hidden md:before:block">
          {[
            {
              year: "2026",
              event: 'Founded in London with the "VOID" Collection.',
            },
            { year: "2027", event: "Expansion into 12 global urban hubs." },
            {
              year: "2028",
              event: 'Launch of the "EXODUS" limited leather line.',
            },
            { year: "Today", event: "Defining the future of urban lifestyle." },
          ].map((item, idx) => (
            <div
              key={idx}
              className={`flex flex-col md:flex-row justify-between items-center w-full ${idx % 2 === 1 ? "md:flex-row-reverse" : ""}`}
            >
              <div className="w-full md:w-5/12 p-8 bg-white/5 border border-white/10 mb-4 md:mb-0">
                <span className="text-[#39FF14] font-black text-xl mb-2 block">
                  {item.year}
                </span>
                <p className="text-white/60 text-sm font-bold uppercase tracking-widest">
                  {item.event}
                </p>
              </div>
              <div className="hidden md:flex items-center justify-center w-2/12 z-10">
                <div className="w-4 h-4 rounded-full bg-[#39FF14] shadow-[0_0_15px_#39FF14]" />
              </div>
              <div className="w-full md:w-5/12" />
            </div>
          ))}
        </div>
      </section>

      {/* Team Preview */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <h2 className="text-4xl font-black tracking-tighter uppercase">
            The <span className="text-[#39FF14]">Collective</span>
          </h2>
          <p className="text-white/30 uppercase tracking-[0.2em] font-bold text-xs">
            Architects of disruption
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {teamMembers.map((member) => {
            const memberId = member.id;
            const photoId = memberId * 1000 + 60000;
            const imageUrl = `https://images.pexels.com/photos/${photoId}/pexels-photo-${photoId}.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop`;

            return (
              <div key={memberId} className="space-y-4 group">
                <div className="aspect-[4/5] bg-white/5 border border-white/10 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                  <img
                    src={imageUrl}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    alt={`Team Member 00${memberId}`}
                  />
                </div>
                <div className="text-center md:text-left">
                  <h4 className="text-white font-black uppercase tracking-widest text-sm">
                    Member 00{memberId}
                  </h4>
                  <p className="text-white/30 text-[10px] font-bold uppercase tracking-widest">
                    {member.role}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
