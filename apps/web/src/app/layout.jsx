"use client";
import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Toaster } from "sonner";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      cacheTime: 1000 * 60 * 30, // 30 minutes
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export default function RootLayout({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      <html lang="en" className="dark">
        <head>
          <title>EXIT STORE | Premium Streetwear</title>
          <meta
            name="description"
            content="Your Exit from Ordinary. High-end streetwear and lifestyle brand."
          />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin="anonymous"
          />
          <link
            href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
            rel="stylesheet"
          />
        </head>
        <body className="bg-[#0B0B0B] text-white font-['Inter',sans-serif] selection:bg-[#39FF14] selection:text-black">
          <Navbar />
          <main className="min-h-screen pt-20">{children}</main>
          <Footer />
          <Toaster position="top-right" theme="dark" richColors />

          <style jsx global>{`
            @keyframes slideUp {
              from { transform: translateY(20px); opacity: 0; }
              to { transform: translateY(0); opacity: 1; }
            }
            @keyframes fadeIn {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            @keyframes scaleIn {
              from { transform: scale(0.95); opacity: 0; }
              to { transform: scale(1); opacity: 1; }
            }
            .animate-slide-up {
              animation: slideUp 0.6s ease-out forwards;
            }
            .animate-fade-in {
              animation: fadeIn 0.8s ease-out forwards;
            }
            .animate-scale-in {
              animation: scaleIn 0.5s ease-out forwards;
            }
            
            /* Custom scrollbar */
            ::-webkit-scrollbar {
              width: 8px;
            }
            ::-webkit-scrollbar-track {
              background: #0B0B0B;
            }
            ::-webkit-scrollbar-thumb {
              background: #333;
              border-radius: 4px;
            }
            ::-webkit-scrollbar-thumb:hover {
              background: #39FF14;
            }

            body {
              overflow-x: hidden;
            }
          `}</style>
        </body>
      </html>
    </QueryClientProvider>
  );
}
