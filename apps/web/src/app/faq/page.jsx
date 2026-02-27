"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus, HelpCircle, ArrowRight } from "lucide-react";

export default function FAQPage() {
  const [activeFaq, setActiveFaq] = useState(null);

  const faqs = [
    {
      category: "Shipping & Delivery",
      questions: [
        {
          q: "How long does shipping take?",
          a: "Standard shipping takes 3-5 business days globally. Express options are available at checkout for 1-2 day delivery.",
        },
        {
          q: "Do you ship internationally?",
          a: "Yes, EXIT ships to over 50 countries. Shipping costs and delivery times vary by location.",
        },
        {
          q: "Can I track my order?",
          a: "Once your transmission is processed, you will receive a tracking link via email.",
        },
      ],
    },
    {
      category: "Returns & Exchanges",
      questions: [
        {
          q: "What is your return policy?",
          a: "We offer a 30-day exit window for all unworn items in original packaging. Some limited drops may be final sale.",
        },
        {
          q: "How do I start an exchange?",
          a: "Contact our support archive through the contact page with your order ID to initiate an exchange.",
        },
      ],
    },
    {
      category: "Payments & Security",
      questions: [
        {
          q: "What payment methods do you accept?",
          a: "We accept all major credit cards, PayPal, and Apple Pay. Crypto payments are coming soon.",
        },
        {
          q: "Is my data secure?",
          a: "We use 256-bit SSL encryption to ensure all transmissions are 100% secure.",
        },
      ],
    },
  ];

  return (
    <div className="bg-[#0B0B0B] min-h-screen pt-12 pb-24 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase leading-none">
            The <span className="text-[#39FF14]">Knowledge</span>
          </h1>
          <p className="text-white/50 uppercase tracking-[0.4em] text-xs font-bold">
            Frequently Asked Transmissions
          </p>
        </div>

        <div className="space-y-16">
          {faqs.map((group, groupIdx) => (
            <div key={groupIdx} className="space-y-6">
              <h3 className="text-[#39FF14] text-sm font-black uppercase tracking-[0.3em] pl-4 border-l-2 border-[#39FF14]">
                {group.category}
              </h3>
              <div className="space-y-4">
                {group.questions.map((faq, idx) => {
                  const id = `${groupIdx}-${idx}`;
                  const isOpen = activeFaq === id;
                  return (
                    <div
                      key={idx}
                      className="bg-white/5 border border-white/10 overflow-hidden group hover:border-white/20 transition-colors"
                    >
                      <button
                        onClick={() => setActiveFaq(isOpen ? null : id)}
                        className="w-full flex items-center justify-between p-6 text-left"
                      >
                        <span className="text-white font-bold uppercase tracking-widest text-sm pr-8">
                          {faq.q}
                        </span>
                        <div
                          className={`p-2 rounded-full transition-all ${isOpen ? "bg-[#39FF14] text-black rotate-180" : "bg-white/5 text-white/50"}`}
                        >
                          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                        </div>
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="px-6 pb-6"
                          >
                            <p className="text-white/50 text-sm leading-relaxed border-t border-white/10 pt-4">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Still Need Help? */}
        <div className="mt-24 p-12 bg-white/5 border border-white/10 text-center space-y-6">
          <HelpCircle size={40} className="mx-auto text-[#39FF14]" />
          <h3 className="text-3xl font-black uppercase tracking-tighter">
            Still Need Clarity?
          </h3>
          <p className="text-white/50 max-w-md mx-auto">
            Our support team is standing by to help you with any further
            questions about the exit process.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-10 py-5 bg-[#39FF14] text-black font-black uppercase tracking-widest text-xs hover:bg-white transition-all group"
          >
            Contact Support{" "}
            <ArrowRight
              size={16}
              className="ml-2 group-hover:translate-x-1 transition-transform"
            />
          </a>
        </div>
      </div>
    </div>
  );
}
