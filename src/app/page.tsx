import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { HelpWidget } from "@/components/help-widget";
import { Button } from "@/components/ui/button";
import { Search, PlusCircle, History, MapPin, Shield, PackageSearch, ArrowRight, FileQuestion } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col selection:bg-primary/30">
      <Navbar />
      
      <main className="flex-1 relative">
        {/* Hero Section */}
        <section className="relative pt-32 pb-24 md:pt-48 md:pb-36 overflow-hidden">
          <div className="container mx-auto px-4 relative z-10 text-center">
            <div className="flex flex-col items-center mb-12">
              <div className="relative mb-8 animate-float">
                <div className="absolute inset-0 bg-primary blur-3xl opacity-30 rounded-full" />
                <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 text-white p-6 rounded-[2.5rem] shadow-2xl">
                  <PackageSearch className="h-16 w-16 md:h-20 md:w-20" />
                </div>
              </div>
              <h1 className="text-6xl md:text-8xl font-brand font-black tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
                CampusFinder
              </h1>
              <div className="space-y-2">
                <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-brand font-medium leading-relaxed tracking-tight">
                  The smart way to reunite lost items with their owners.
                </p>
                <p className="text-2xl md:text-3xl text-white font-brand font-bold tracking-tight">
                  From lost to found in one place.
                </p>
              </div>
            </div>
            
            <div className="flex flex-col justify-center items-center gap-6 max-w-md mx-auto w-full px-4 mt-12">
              <Link href="/report-lost" className="w-full">
                <Button 
                  size="lg" 
                  className="h-16 w-full text-lg font-bold rounded-2xl shadow-[0_8px_0_rgb(220,130,150)] hover:shadow-[0_10px_0_rgb(220,130,150)] active:shadow-none active:translate-y-2 transition-all duration-75 group bg-gradient-to-b from-rose-300 to-rose-400 border-b-4 border-rose-500 text-white relative overflow-hidden"
                >
                  <FileQuestion className="mr-2 h-6 w-6" />
                  Report Lost Item
                  <ArrowRight className="ml-2 h-5 w-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </Button>
              </Link>
              
              <Link href="/report-found" className="w-full">
                <Button 
                  size="lg" 
                  className="h-16 w-full text-lg font-bold rounded-2xl shadow-[0_8px_0_rgb(80,180,170)] hover:shadow-[0_10px_0_rgb(80,180,170)] active:shadow-none active:translate-y-2 transition-all duration-75 bg-gradient-to-b from-teal-300 to-teal-400 text-white border-b-4 border-teal-500"
                >
                  <PlusCircle className="mr-2 h-6 w-6" />
                  Report Found Item
                </Button>
              </Link>
              
              <Link href="/recent" className="w-full">
                <Button 
                  size="lg" 
                  className="h-16 w-full text-lg font-bold rounded-2xl shadow-[0_8px_0_rgb(110,110,220)] hover:shadow-[0_10px_0_rgb(110,110,220)] active:shadow-none active:translate-y-2 transition-all duration-75 bg-gradient-to-b from-indigo-400 to-indigo-500 text-white border-b-4 border-indigo-600"
                >
                  <History className="mr-2 h-6 w-6" />
                  All Found Items
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Background Blobs */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl -z-10 pointer-events-none opacity-20">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary rounded-full blur-[120px] animate-pulse delay-700" />
            <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-accent rounded-full blur-[100px] animate-pulse delay-1000" />
          </div>
        </section>

        {/* How it works */}
        <section className="py-32 relative">
          <div className="container mx-auto px-4">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-brand font-bold mb-6">Seamless Recovery</h2>
              <p className="text-muted-foreground max-w-xl mx-auto text-lg leading-relaxed font-brand">We've built a trust-centric platform designed for the unique needs of our campus community.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="group p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-2">
                <div className="h-14 w-14 rounded-2xl bg-primary/20 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-primary/10">
                  <Search className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-brand font-bold mb-4">Smart Search</h3>
                <p className="text-muted-foreground leading-relaxed">AI-powered item matching that helps identify belongings through tags, descriptions, and visual traits.</p>
              </div>
              <div className="group p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-2">
                <div className="h-14 w-14 rounded-2xl bg-secondary/20 text-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-secondary/10">
                  <MapPin className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-brand font-bold mb-4">Live Mapping</h3>
                <p className="text-muted-foreground leading-relaxed">Pin precise discovery locations on our interactive campus map to help others retracing their steps.</p>
              </div>
              <div className="group p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-2">
                <div className="h-14 w-14 rounded-2xl bg-accent/20 text-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-accent/10">
                  <Shield className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-brand font-bold mb-4">Secure Handover</h3>
                <p className="text-muted-foreground leading-relaxed">Multi-factor verification protocols to ensure every lost item returns to its rightful owner securely.</p>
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
