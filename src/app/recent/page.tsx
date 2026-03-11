
"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ArrowLeft, MapPin, Calendar, Clock } from "lucide-react";
import { collection, query, orderBy } from "firebase/firestore";
import { useFirestore, useCollection } from "@/firebase";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function RecentPage() {
  const db = useFirestore();

  const foundItemsQuery = useMemo(() => {
    if (!db) return null;
    return query(collection(db, "found_items"), orderBy("createdAt", "desc"));
  }, [db]);

  const { data: foundItems, loading } = useCollection(foundItemsQuery);

  // Updated example items as requested
  const exampleItems = [
    {
      id: "ex-airpods",
      itemName: "AirPods Pro",
      description: "Found in a white charging case. Left on a table in the quiet study zone.",
      location: "Main Library - Quiet Zone",
      dateFound: "2024-05-18",
      imageUrl: PlaceHolderImages.find(p => p.id === "found-airpods")?.imageUrl || "https://picsum.photos/seed/airpods/600/400",
      createdAt: { toDate: () => new Date() },
      isExample: true
    },
    {
      id: "ex-watch",
      itemName: "Smart Watch",
      description: "Black smart watch with a dark grey sport band. Still powered on.",
      location: "Campus Gym - Locker Room",
      dateFound: "2024-05-17",
      imageUrl: PlaceHolderImages.find(p => p.id === "found-watch")?.imageUrl || "https://picsum.photos/seed/watch/600/400",
      createdAt: { toDate: () => new Date() },
      isExample: true
    },
    {
      id: "ex-chain",
      itemName: "Silver Chain",
      description: "A thin silver neck chain with a small geometric pendant.",
      location: "Engineering Quad Fountain",
      dateFound: "2024-05-16",
      imageUrl: PlaceHolderImages.find(p => p.id === "found-chain")?.imageUrl || "https://picsum.photos/seed/chain/600/400",
      createdAt: { toDate: () => new Date() },
      isExample: true
    }
  ];

  const displayItems = foundItems && foundItems.length > 0 ? foundItems : (loading ? [] : exampleItems);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-32 pb-20 relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-white mb-6 transition-colors group">
                <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                Back to Home
              </Link>
              <h1 className="text-4xl md:text-6xl font-brand font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
                All Found Items
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl font-brand">
                Browse all items found across campus. If you recognize something, please contact the student union with proof of ownership.
              </p>
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-32">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4" />
              <p className="text-muted-foreground font-brand">Searching records...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayItems.map((item: any) => (
                <Card key={item.id} className="bg-white/5 backdrop-blur-md border-white/10 hover:bg-white/10 transition-all rounded-[2rem] overflow-hidden group border-b-4 border-transparent hover:border-teal-500/50">
                  <div className="relative aspect-video w-full overflow-hidden">
                    <Image 
                      src={item.imageUrl || "https://picsum.photos/seed/item/600/400"} 
                      alt={item.itemName}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      {item.isExample ? (
                        <Badge className="bg-amber-500/80 text-white border-none px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm">
                          Example Item
                        </Badge>
                      ) : (
                        <Badge className="bg-teal-500/80 text-white border-none px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-sm">
                          Verified Find
                        </Badge>
                      )}
                    </div>
                  </div>

                  <CardHeader className="p-6 pb-2">
                    <div className="flex justify-between items-start mb-2">
                      <div className="text-[10px] text-muted-foreground flex items-center uppercase tracking-widest font-bold">
                        <Clock className="h-3.5 w-3.5 mr-1 text-teal-400" />
                        {item.createdAt?.toDate ? item.createdAt.toDate().toLocaleDateString() : "Recently"}
                      </div>
                    </div>
                    <CardTitle className="text-2xl font-brand font-bold text-white group-hover:text-teal-400 transition-colors">
                      {item.itemName}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="p-6 pt-0 space-y-4">
                    <p className="text-muted-foreground line-clamp-2 text-sm leading-relaxed font-brand italic">
                      "{item.description}"
                    </p>
                    
                    <div className="space-y-3 pt-4 border-t border-white/5">
                      <div className="flex items-center text-sm text-white/80">
                        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center mr-3 group-hover:bg-teal-500/20 transition-colors">
                          <MapPin className="h-4 w-4 text-teal-400" />
                        </div>
                        <span className="font-brand font-medium">{item.location}</span>
                      </div>
                      <div className="flex items-center text-sm text-white/80">
                        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center mr-3 group-hover:bg-teal-500/20 transition-colors">
                          <Calendar className="h-4 w-4 text-teal-400" />
                        </div>
                        <span className="font-brand font-medium">Found: {item.dateFound ? new Date(item.dateFound).toLocaleDateString() : "Unknown"}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Dynamic Background Blurs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl -z-10 pointer-events-none opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500 rounded-full blur-[150px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500 rounded-full blur-[120px] animate-pulse delay-1000" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
