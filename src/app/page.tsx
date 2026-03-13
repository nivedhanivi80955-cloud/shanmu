import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { HelpWidget } from "@/components/help-widget";
import { Button } from "@/components/ui/button";
import { Search, PlusCircle, History, MapPin, Shield, PackageSearch, ArrowRight, FileQuestion } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      
      <main className="flex-1 relative">
        {/* Hero Section */}
        <section className="relative pt-32 pb-24 md:pt-48 md:pb-36 overflow-hidden bg-white">
          <div className="container mx-auto px-4 relative z-10 text-center">
            <div className="flex flex-col items-center mb-12">
              <div className="relative mb-8 animate-float">
                <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full" />
                <div className="relative bg-white border border-slate-200 text-primary p-6 rounded-[2.5rem] shadow-xl">
                  <PackageSearch className="h-16 w-16 md:h-20 md:w-20" />
                </div>
              </div>
              <h1 className="text-6xl md:text-8xl font-brand font-black tracking-tighter mb-4 text-slate-900">
                CampusFinder
              </h1>
              <div className="space-y-2">
                <p className="text-xl md:text-2xl text-slate-500 max-w-2xl mx-auto font-brand font-medium leading-relaxed tracking-tight">
                  The smart way to reunite lost items with their owners.
                </p>
                <p className="text-2xl md:text-3xl text-primary font-brand font-bold tracking-tight">
                  From lost to found in one place.
                </p>
              </div>
            </div>
            
            <div className="flex flex-col justify-center items-center gap-6 max-w-md mx-auto w-full px-4 mt-12">
              <Link href="/report-lost" className="w-full">
                <Button 
                  size="lg" 
                  className="h-16 w-full text-lg font-bold rounded-2xl shadow-[0_8px_0_#e11d48] hover:shadow-[0_10px_0_#e11d48] active:shadow-none active:translate-y-2 transition-all duration-75 group bg-gradient-to-b from-rose-400 to-rose-500 border-b-4 border-rose-600 text-white relative overflow-hidden"
                >
                  <FileQuestion className="mr-2 h-6 w-6" />
                  Report Lost Item
                  <ArrowRight className="ml-2 h-5 w-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </Button>
              </Link>
              
              <Link href="/report-found" className="w-full">
                <Button 
                  size="lg" 
                  className="h-16 w-full text-lg font-bold rounded-2xl shadow-[0_8px_0_#0d9488] hover:shadow-[0_10px_0_#0d9488] active:shadow-none active:translate-y-2 transition-all duration-75 bg-gradient-to-b from-teal-400 to-teal-500 text-white border-b-4 border-teal-600"
                >
                  <PlusCircle className="mr-2 h-6 w-6" />
                  Report Found Item
                </Button>
              </Link>
              
              <Link href="/recent" className="w-full">
                <Button 
                  size="lg" 
                  className="h-16 w-full text-lg font-bold rounded-2xl shadow-[0_8px_0_#4f46e5] hover:shadow-[0_10px_0_#4f46e5] active:shadow-none active:translate-y-2 transition-all duration-75 bg-gradient-to-b from-indigo-500 to-indigo-600 text-white border-b-4 border-indigo-700"
                >
                  <History className="mr-2 h-6 w-6" />
                  All Found Items
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Decorative shapes */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl -z-10 pointer-events-none opacity-40">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-[120px]" />
          </div>
        </section>

        {/* How it works */}
        <section className="py-32 relative bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-brand font-bold mb-6 text-slate-900">Seamless Recovery</h2>
              <p className="text-slate-500 max-w-xl mx-auto text-lg leading-relaxed font-brand">We've built a trust-centric platform designed for the unique needs of our campus community.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="group p-8 rounded-[2rem] bg-white border border-slate-200 hover:border-primary/30 transition-all hover:-translate-y-2 shadow-sm">
                <div className="h-14 w-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Search className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-brand font-bold mb-4 text-slate-900">Smart Search</h3>
                <p className="text-slate-500 leading-relaxed">AI-powered item matching that helps identify belongings through tags, descriptions, and visual traits.</p>
              </div>
              <div className="group p-8 rounded-[2rem] bg-white border border-slate-200 hover:border-secondary/30 transition-all hover:-translate-y-2 shadow-sm">
                <div className="h-14 w-14 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <MapPin className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-brand font-bold mb-4 text-slate-900">Live Mapping</h3>
                <p className="text-slate-500 leading-relaxed">Pin precise discovery locations on our interactive campus map to help others retracing their steps.</p>
              </div>
              <div className="group p-8 rounded-[2rem] bg-white border border-slate-200 hover:border-accent/30 transition-all hover:-translate-y-2 shadow-sm">
                <div className="h-14 w-14 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Shield className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-brand font-bold mb-4 text-slate-900">Secure Handover</h3>
                <p className="text-slate-500 leading-relaxed">Multi-factor verification protocols to ensure every lost item returns to its rightful owner securely.</p>
              </div>
            </div>
          </div>
        </section>

        <HelpWidget />
      </main>

      <Footer />
    </div>
  );
}