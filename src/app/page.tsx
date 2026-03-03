
import React from "react";
import { Navbar } from "@/components/navbar";
import { CategoryBar } from "@/components/category-bar";
import { PromoCarousel } from "@/components/promo-carousel";
import { ProductSection } from "@/components/product-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <CategoryBar />
        
        {/* Background wrapper for the main content area */}
        <div className="bg-background pb-12">
          <PromoCarousel />
          
          <div className="space-y-8 mt-4">
            <ProductSection 
              title="Best of Electronics" 
              subtitle="Device and Accessories you'll love" 
            />
            
            <ProductSection 
              title="Deals of the Day" 
              subtitle="Grab these hot discounts now!" 
            />
            
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-4 h-64 md:h-80">
              <div className="bg-white rounded-lg overflow-hidden shadow-sm relative group cursor-pointer border border-transparent hover:border-secondary transition-colors">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10" />
                <img src="https://picsum.photos/seed/ad1/600/400" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Ad 1" />
                <div className="absolute bottom-6 left-6 z-20 text-white">
                  <h3 className="text-xl font-bold">New Summer Fashion</h3>
                  <p className="text-sm opacity-90">Up to 60% Off</p>
                </div>
              </div>
              <div className="bg-white rounded-lg overflow-hidden shadow-sm relative group cursor-pointer border border-transparent hover:border-secondary transition-colors">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10" />
                <img src="https://picsum.photos/seed/ad2/600/400" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Ad 2" />
                <div className="absolute bottom-6 left-6 z-20 text-white">
                  <h3 className="text-xl font-bold">Kitchen Essentials</h3>
                  <p className="text-sm opacity-90">Starting at ₹499</p>
                </div>
              </div>
              <div className="bg-white rounded-lg overflow-hidden shadow-sm relative group cursor-pointer border border-transparent hover:border-secondary transition-colors">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10" />
                <img src="https://picsum.photos/seed/ad3/600/400" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Ad 3" />
                <div className="absolute bottom-6 left-6 z-20 text-white">
                  <h3 className="text-xl font-bold">Smart Home Tech</h3>
                  <p className="text-sm opacity-90">Upgrade your life</p>
                </div>
              </div>
            </div>

            <ProductSection 
              title="Suggested for You" 
              subtitle="Based on your recent activity" 
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
