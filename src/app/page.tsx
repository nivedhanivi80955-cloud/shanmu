import React from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Search, Plus, Clock, MapPin, Heart, Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-24 md:py-36 overflow-hidden bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 relative z-10 text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
              CampusFinder
            </h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-2xl mx-auto mb-12 font-medium">
              From lost to found in one place
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <Button size="lg" variant="secondary" className="font-bold px-10 py-7 text-lg rounded-full w-full sm:w-auto shadow-lg hover:shadow-xl transition-all">
                <Search className="mr-2 h-6 w-6" />
                Report Lost Item
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10 font-bold px-10 py-7 text-lg rounded-full w-full sm:w-auto transition-all">
                <Plus className="mr-2 h-6 w-6" />
                Report Found Item
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10 font-bold px-10 py-7 text-lg rounded-full w-full sm:w-auto transition-all">
                <Clock className="mr-2 h-6 w-6" />
                Recent Found Items
              </Button>
            </div>
          </div>
          
          {/* Decorative background element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/20 rounded-full blur-3xl opacity-50 pointer-events-none" />
        </section>

        {/* Features/Trust Section */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">How it works</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">Connecting the campus community to reunite lost belongings with their owners.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="space-y-4 flex flex-col items-center p-6 rounded-3xl border bg-background/50">
                <div className="p-4 rounded-2xl bg-primary/10 text-primary">
                  <Search className="h-10 w-10" />
                </div>
                <h3 className="text-xl font-bold">Search Database</h3>
                <p className="text-muted-foreground">Browse through recently reported items with photos and descriptions.</p>
              </div>
              <div className="space-y-4 flex flex-col items-center p-6 rounded-3xl border bg-background/50">
                <div className="p-4 rounded-2xl bg-secondary/10 text-secondary">
                  <MapPin className="h-10 w-10" />
                </div>
                <h3 className="text-xl font-bold">Pin Locations</h3>
                <p className="text-muted-foreground">Mark exactly where you found or lost an item using our interactive map.</p>
              </div>
              <div className="space-y-4 flex flex-col items-center p-6 rounded-3xl border bg-background/50">
                <div className="p-4 rounded-2xl bg-accent/10 text-accent">
                  <Shield className="h-10 w-10" />
                </div>
                <h3 className="text-xl font-bold">Secure Claims</h3>
                <p className="text-muted-foreground">Verified handover process to ensure items reach their rightful owners.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Community Impact Section */}
        <section className="py-20 border-y bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-around items-center gap-12">
              <div className="text-center">
                <p className="text-5xl font-black text-primary mb-2">1,240</p>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Items Recovered</p>
              </div>
              <div className="text-center">
                <p className="text-5xl font-black text-secondary mb-2">85%</p>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Success Rate</p>
              </div>
              <div className="text-center">
                <p className="text-5xl font-black text-accent mb-2">4,500+</p>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Active Students</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
