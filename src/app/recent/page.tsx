
"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ArrowLeft, MapPin, Calendar, Clock, Search, Filter, Tag, PackageSearch } from "lucide-react";
import { collection, query, orderBy } from "firebase/firestore";
import { useFirestore, useCollection } from "@/firebase";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CATEGORIES = ["All", "Electronics", "Keys", "Accessories", "Books", "Other"];

export default function RecentPage() {
  const db = useFirestore();
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") || "found";
  
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeTab, setActiveTab] = useState(initialTab);

  const foundItemsQuery = useMemo(() => {
    if (!db) return null;
    return query(collection(db, "found_items"), orderBy("createdAt", "desc"));
  }, [db]);

  const lostItemsQuery = useMemo(() => {
    if (!db) return null;
    return query(collection(db, "lost_items"), orderBy("createdAt", "desc"));
  }, [db]);

  const { data: foundItems, loading: loadingFound } = useCollection(foundItemsQuery);
  const { data: lostItems, loading: loadingLost } = useCollection(lostItemsQuery);

  const filteredItems = useMemo(() => {
    const source = activeTab === "found" ? (foundItems || []) : (lostItems || []);
    
    return source.filter((item: any) => {
      const matchesSearch = 
        (item.itemName?.toLowerCase() || "").includes(searchQuery.toLowerCase()) ||
        (item.description?.toLowerCase() || "").includes(searchQuery.toLowerCase());
      
      const matchesCategory = 
        activeCategory === "All" || item.category === activeCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [foundItems, lostItems, activeTab, searchQuery, activeCategory]);

  const isLoading = activeTab === "found" ? loadingFound : loadingLost;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-32 pb-20 relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
            <div>
              <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-white mb-6 transition-colors group">
                <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                Back to Home
              </Link>
              <h1 className="text-4xl md:text-6xl font-brand font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
                Campus History
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl font-brand">
                Browse discovery reports and lost items from the campus community.
              </p>
            </div>

            <div className="w-full md:max-w-md space-y-4">
              <div className="relative group">
                <div className="absolute inset-0 bg-primary/20 blur opacity-0 group-focus-within:opacity-100 transition-opacity rounded-2xl" />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                  placeholder="Search history..."
                  className="h-14 bg-white/5 border-white/10 rounded-2xl pl-12 focus-visible:ring-primary/50"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>

          <Tabs defaultValue={initialTab} onValueChange={setActiveTab} className="w-full mb-12">
            <TabsList className="bg-white/5 border border-white/10 p-1 h-14 rounded-2xl">
              <TabsTrigger 
                value="found" 
                className="rounded-xl px-8 h-full data-[state=active]:bg-teal-500 data-[state=active]:text-white font-bold transition-all"
              >
                <PackageSearch className="mr-2 h-4 w-4" />
                Found Items
              </TabsTrigger>
              <TabsTrigger 
                value="lost" 
                className="rounded-xl px-8 h-full data-[state=active]:bg-rose-500 data-[state=active]:text-white font-bold transition-all"
              >
                <Tag className="mr-2 h-4 w-4" />
                Lost Items
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Categories Chips */}
          <div className="flex flex-wrap gap-3 mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                  activeCategory === cat 
                  ? (activeTab === "found" ? "bg-teal-500 text-white" : "bg-rose-500 text-white") + " shadow-lg"
                  : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-32">
              <div className={`animate-spin rounded-full h-12 w-12 border-b-2 ${activeTab === "found" ? "border-teal-500" : "border-rose-500"} mb-4`} />
              <p className="text-muted-foreground font-brand">Searching records...</p>
            </div>
          ) : filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.map((item: any) => (
                <Card key={item.id} className={`bg-white/5 backdrop-blur-md border-white/10 hover:bg-white/10 transition-all rounded-[2rem] overflow-hidden group border-b-4 border-transparent hover:border-${activeTab === "found" ? "teal-500" : "rose-500"}/50`}>
                  <CardHeader className="p-8 pb-4">
                    <div className="flex justify-between items-start mb-4">
                      <div className="text-[10px] text-muted-foreground flex items-center uppercase tracking-widest font-bold">
                        <Clock className={`h-3.5 w-3.5 mr-1 ${activeTab === "found" ? "text-teal-400" : "text-rose-400"}`} />
                        {item.createdAt?.toDate ? item.createdAt.toDate().toLocaleDateString() : "Recently"}
                      </div>
                      <Badge variant="outline" className={`${activeTab === "found" ? "bg-teal-500/10 text-teal-400 border-teal-500/20" : "bg-rose-500/10 text-rose-400 border-rose-500/20"} px-3 py-1 rounded-lg`}>
                        {item.category || "Item"}
                      </Badge>
                    </div>
                    <CardTitle className={`text-3xl font-brand font-bold text-white group-hover:text-${activeTab === "found" ? "teal-400" : "rose-400"} transition-colors`}>
                      {item.itemName}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="p-8 pt-0 space-y-6">
                    <p className="text-muted-foreground text-base leading-relaxed font-brand italic">
                      "{item.description}"
                    </p>
                    
                    <div className="space-y-4 pt-6 border-t border-white/5">
                      {item.location && (
                        <div className="flex items-center text-sm text-white/90">
                          <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mr-4 group-hover:bg-${activeTab === "found" ? "teal-500/20" : "rose-500/20"} transition-colors`}>
                            <MapPin className={`h-5 w-5 ${activeTab === "found" ? "text-teal-400" : "text-rose-400"}`} />
                          </div>
                          <span className="font-brand font-semibold text-lg">{item.location}</span>
                        </div>
                      )}
                      <div className="flex items-center text-sm text-white/90">
                        <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mr-4 group-hover:bg-${activeTab === "found" ? "teal-500/20" : "rose-500/20"} transition-colors`}>
                          <Calendar className={`h-5 w-5 ${activeTab === "found" ? "text-teal-400" : "text-rose-400"}`} />
                        </div>
                        <span className="font-brand font-semibold text-lg">
                          {activeTab === "found" ? "Found: " : "Lost: "} 
                          {item.dateFound || item.dateLost ? new Date(item.dateFound || item.dateLost).toLocaleDateString() : "Unknown"}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-32 bg-white/5 rounded-[2.5rem] border border-dashed border-white/10">
              <Filter className="h-16 w-16 text-muted-foreground mx-auto mb-6 opacity-20" />
              <h3 className="text-2xl font-brand font-bold mb-2">No items match your search</h3>
              <p className="text-muted-foreground">Try adjusting your filters or checking back later.</p>
            </div>
          )}
        </div>

        {/* Dynamic Background Blurs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl -z-10 pointer-events-none opacity-10">
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] ${activeTab === "found" ? "bg-teal-500" : "bg-rose-500"} rounded-full blur-[150px] animate-pulse`} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
