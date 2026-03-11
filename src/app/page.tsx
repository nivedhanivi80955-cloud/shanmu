import React from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Search, MapPin, Heart, Plus, Clock } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 relative z-10 text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
              CampusFinder
            </h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-2xl mx-auto mb-10 font-medium">
              From lost to found in one place
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Button size="lg" variant="secondary" className="font-bold px-8 py-6 text-lg rounded-full w-full sm:w-auto">
                <Search className="mr-2 h-5 w-5" />
                Report Lost Item
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10 font-bold px-8 py-6 text-lg rounded-full w-full sm:w-auto">
                <Plus className="mr-2 h-5 w-5" />
                Report Found Item
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10 font-bold px-8 py-6 text-lg rounded-full w-full sm:w-auto">
                <Clock className="mr-2 h-5 w-5" />
                Recent Found Items
              </Button>
            </div>
          </div>
          
          {/* Decorative background element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/20 rounded-full blur-3xl opacity-50 pointer-events-none" />
        </section>

        {/* Features Section */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="space-y-4 flex flex-col items-center">
                <div className="p-4 rounded-2xl bg-primary/10 text-primary">
                  <Search className="h-10 w-10" />
                </div>
                <h3 className="text-xl font-bold">Quick Search</h3>
                <p className="text-muted-foreground">Easily browse through items found on campus using filters and tags.</p>
              </div>
              <div className="space-y-4 flex flex-col items-center">
                <div className="p-4 rounded-2xl bg-secondary/10 text-secondary">
                  <MapPin className="h-10 w-10" />
                </div>
                <h3 className="text-xl font-bold">Location Based</h3>
                <p className="text-muted-foreground">Know exactly where an item was lost or found with precise campus map locations.</p>
              </div>
              <div className="space-y-4 flex flex-col items-center">
                <div className="p-4 rounded-2xl bg-accent/10 text-accent">
                  <Heart className="h-10 w-10" />
                </div>
                <h3 className="text-xl font-bold">Community Driven</h3>
                <p className="text-muted-foreground">Built for students, by students. Help your peers reunite with their belongings.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 border-y">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-around items-center gap-8">
              <div className="text-center">
                <p className="text-4xl font-black text-primary">500+</p>
                <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Items Found</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-black text-primary">200+</p>
                <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Active Users</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-black text-primary">15</p>
                <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Campus Hubs</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
