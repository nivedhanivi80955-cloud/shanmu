
"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, History, MapPin, Calendar, Clock, PackageSearch } from "lucide-react";
import { collection, query, orderBy } from "firebase/firestore";
import { useFirestore, useCollection } from "@/firebase";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function RecentPage() {
  const db = useFirestore();

  const foundItemsQuery = useMemo(() => {
    if (!db) return null;
    return query(collection(db, "found_items"), orderBy("createdAt", "desc"));
  }, [db]);

  const { data: foundItems, loading, error } = useCollection(foundItemsQuery);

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
              <h1 className="text-4xl md:text-6xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
                All Found Items
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl">
                Browse through all items discovered on campus. If you see something that belongs to you, follow the claim instructions.
              </p>
            </div>
            
            <Link href="/report-found">
              <Button size="lg" className="rounded-2xl h-14 px-8 font-bold bg-teal-500 hover:bg-teal-600 text-white shadow-lg shadow-teal-500/20">
                I Found Something
              </Button>
            </Link>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-32">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4" />
              <p className="text-muted-foreground">Loading items...</p>
            </div>
          ) : foundItems && foundItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {foundItems.map((item: any) => (
                <Card key={item.id} className="bg-white/5 backdrop-blur-md border-white/10 hover:bg-white/10 transition-all rounded-[2rem] overflow-hidden group">
                  <CardHeader className="p-6 pb-0">
                    <div className="flex justify-between items-start mb-4">
                      <Badge className="bg-teal-500/20 text-teal-400 hover:bg-teal-500/30 border-none px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                        Found Item
                      </Badge>
                      <div className="text-xs text-muted-foreground flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {item.createdAt?.toDate().toLocaleDateString() || "Recently"}
                      </div>
                    </div>
                    <CardTitle className="text-2xl font-bold text-white group-hover:text-teal-400 transition-colors">
                      {item.itemName}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <p className="text-muted-foreground line-clamp-3 text-sm leading-relaxed">
                      {item.description}
                    </p>
                    
                    <div className="space-y-2 pt-4 border-t border-white/5">
                      <div className="flex items-center text-sm text-white/80">
                        <MapPin className="h-4 w-4 mr-2 text-teal-400" />
                        {item.location}
                      </div>
                      <div className="flex items-center text-sm text-white/80">
                        <Calendar className="h-4 w-4 mr-2 text-teal-400" />
                        Found on: {new Date(item.dateFound).toLocaleDateString()}
                      </div>
                    </div>

                    <Button className="w-full mt-4 rounded-xl h-12 font-bold bg-white/5 hover:bg-teal-500 hover:text-white transition-all">
                      Claim This Item
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-32 bg-white/5 backdrop-blur-md rounded-[3rem] border border-white/10 text-center px-4">
              <div className="bg-indigo-500/20 text-indigo-400 p-8 rounded-[2rem] mb-8">
                <PackageSearch className="h-16 w-16" />
              </div>
              <h2 className="text-3xl font-bold mb-4">No found items yet</h2>
              <p className="text-muted-foreground max-w-md mx-auto mb-8">
                The database is currently empty. If you've found something on campus, be the first to help out by reporting it!
              </p>
              <Link href="/report-found">
                <Button variant="outline" className="rounded-xl h-12 px-6">
                  Report a Found Item
                </Button>
              </Link>
            </div>
          )}
        </div>

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl -z-10 pointer-events-none opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500 rounded-full blur-[150px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500 rounded-full blur-[120px]" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
