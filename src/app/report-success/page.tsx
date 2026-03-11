
"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useFirestore, useDoc } from "@/firebase";
import { doc } from "firebase/firestore";
import { CheckCircle2, PackageSearch, Tag, MapPin, Calendar, ArrowRight, History, Phone, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ReportSuccessPage() {
  const searchParams = useSearchParams();
  const db = useFirestore();
  
  const id = searchParams.get("id");
  const type = searchParams.get("type") || "found"; // "found" or "lost"

  const docRef = useMemo(() => {
    if (!db || !id) return null;
    return doc(db, type === "found" ? "found_items" : "lost_items", id);
  }, [db, id, type]);

  const { data: item, loading } = useDoc(docRef);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-32 pb-20 relative text-white">
        <div className="container mx-auto px-4 max-w-3xl relative z-10">
          <div className="flex flex-col items-center text-center mb-12">
            <div className="relative mb-8 animate-float">
              <div className="absolute inset-0 bg-green-500 blur-3xl opacity-30 rounded-full" />
              <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 text-green-400 p-6 rounded-[2.5rem] shadow-2xl">
                <CheckCircle2 className="h-20 w-20" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-brand font-black mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
              Report Submitted!
            </h1>
            <p className="text-xl text-muted-foreground font-brand font-medium">
              Thank you for helping keep our campus safe and organized.
            </p>
          </div>

          <Card className="bg-white/5 backdrop-blur-xl border-white/10 shadow-2xl rounded-[2.5rem] overflow-hidden mb-12">
            <CardHeader className="p-8 md:p-12 border-b border-white/5">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <Badge variant="outline" className={`${type === "found" ? "bg-teal-500/10 text-teal-400 border-teal-500/20" : "bg-rose-500/10 text-rose-400 border-rose-500/20"} px-4 py-1.5 rounded-full text-sm font-bold tracking-tight`}>
                    {type === "found" ? "Found Discovery" : "Lost Report"}
                  </Badge>
                  <CardTitle className="text-3xl md:text-5xl font-brand font-black mt-4">
                    {loading ? "Loading details..." : (item?.itemName || "Reported Item")}
                  </CardTitle>
                </div>
                <div className={`p-4 rounded-2xl ${type === "found" ? "bg-teal-500/20 text-teal-400" : "bg-rose-500/20 text-rose-400"}`}>
                  {type === "found" ? <PackageSearch className="h-8 w-8" /> : <Tag className="h-8 w-8" />}
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="p-8 md:p-12 space-y-10">
              {!loading && item && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Category</p>
                      <p className="text-xl font-brand font-bold">{item.category}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Location</p>
                      <div className="flex items-center text-xl font-brand font-bold">
                        <MapPin className={`mr-2 h-5 w-5 ${type === "found" ? "text-teal-400" : "text-rose-400"}`} />
                        {item.location}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Date</p>
                      <div className="flex items-center text-xl font-brand font-bold">
                        <Calendar className={`mr-2 h-5 w-5 ${type === "found" ? "text-teal-400" : "text-rose-400"}`} />
                        {item.dateFound || item.dateLost}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Contact</p>
                      <div className="flex items-center text-xl font-brand font-bold">
                        <Phone className={`mr-2 h-5 w-5 ${type === "found" ? "text-teal-400" : "text-rose-400"}`} />
                        {item.contact}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 p-6 rounded-3xl bg-white/5 border border-white/10">
                    <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold flex items-center mb-2">
                      <Info className="mr-2 h-4 w-4" />
                      Description
                    </p>
                    <p className="text-lg font-brand italic text-muted-foreground leading-relaxed">
                      "{item.description}"
                    </p>
                  </div>
                </>
              )}
              {loading && (
                <div className="flex justify-center py-20">
                  <div className={`animate-spin rounded-full h-12 w-12 border-b-2 ${type === "found" ? "border-teal-500" : "border-rose-500"}`} />
                </div>
              )}
            </CardContent>
          </Card>

          <div className="flex flex-col md:flex-row gap-6 max-w-xl mx-auto">
            <Link href={`/recent?tab=${type}`} className="flex-1">
              <Button 
                size="lg" 
                className={`h-16 w-full text-lg font-bold rounded-2xl shadow-[0_8px_0_rgb(110,110,220)] hover:shadow-[0_10px_0_rgb(110,110,220)] active:shadow-none active:translate-y-2 transition-all duration-75 bg-gradient-to-b from-indigo-400 to-indigo-500 text-white border-b-4 border-indigo-600`}
              >
                <History className="mr-2 h-6 w-6" />
                View History
              </Button>
            </Link>
            
            <Link href="/" className="flex-1">
              <Button 
                variant="outline"
                size="lg" 
                className="h-16 w-full text-lg font-bold rounded-2xl border-white/20 bg-white/5 hover:bg-white/10 text-white"
              >
                Return Home
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Success Background Blobs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl -z-10 pointer-events-none opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500 rounded-full blur-[120px] animate-pulse" />
          <div className={`absolute bottom-1/4 right-1/4 w-96 h-96 ${type === "found" ? "bg-teal-500" : "bg-rose-500"} rounded-full blur-[120px] animate-pulse delay-700`} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
