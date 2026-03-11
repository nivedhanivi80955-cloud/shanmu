
"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, History, Clock } from "lucide-react";

export default function RecentPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-32 pb-20 relative">
        <div className="container mx-auto px-4 relative z-10">
          <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-white mb-8 transition-colors group">
            <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>

          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-black mb-4">All Found Items</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Browse through all items discovered on campus. If you see something that belongs to you, follow the claim instructions.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center py-20 bg-white/5 backdrop-blur-md rounded-[3rem] border border-white/10">
            <div className="bg-indigo-500/20 text-indigo-400 p-6 rounded-full mb-6">
              <History className="h-12 w-12" />
            </div>
            <h2 className="text-2xl font-bold mb-2">No found items yet</h2>
            <p className="text-muted-foreground">Check back later or report something you've found!</p>
          </div>
        </div>

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl -z-10 pointer-events-none opacity-5">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500 rounded-full blur-[150px]" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
