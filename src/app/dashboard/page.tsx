
"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useUser, useFirestore, useCollection } from "@/firebase";
import { collection, query, where, orderBy } from "firebase/firestore";
import { 
  PackageSearch, 
  Tag, 
  PlusCircle, 
  History, 
  Settings, 
  User, 
  MapPin, 
  Calendar,
  ArrowRight,
  ShieldCheck,
  Clock,
  LayoutDashboard
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DashboardPage() {
  const { user, loading: userLoading } = useUser();
  const db = useFirestore();

  const myFoundItemsQuery = useMemo(() => {
    if (!db || !user) return null;
    return query(
      collection(db, "found_items"), 
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc")
    );
  }, [db, user]);

  const myLostItemsQuery = useMemo(() => {
    if (!db || !user) return null;
    return query(
      collection(db, "lost_items"), 
      where("userId", "==", user.uid),
      orderBy("createdAt", "desc")
    );
  }, [db, user]);

  const { data: foundItems, loading: foundLoading } = useCollection(myFoundItemsQuery);
  const { data: lostItems, loading: lostLoading } = useCollection(myLostItemsQuery);

  if (userLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-4">
        <div className="text-center space-y-6 max-w-md">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-200">
            <ShieldCheck className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-3xl font-brand font-black text-slate-900">Access Restricted</h1>
            <p className="text-slate-500 mt-4">Please sign in to access your personal dashboard and manage your reports.</p>
            <Link href="/" className="block mt-8">
              <Button className="w-full h-12 rounded-xl font-bold">Return Home</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      
      <main className="flex-1 pt-32 pb-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div className="flex items-center space-x-6">
              <div className="h-20 w-20 rounded-3xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20">
                <LayoutDashboard className="h-10 w-10" />
              </div>
              <div>
                <h1 className="text-4xl font-brand font-black text-slate-900 tracking-tight">Dashboard</h1>
                <p className="text-slate-500 font-brand font-medium">Welcome back, {user.displayName || "Student"}</p>
              </div>
            </div>
            
            <div className="flex space-x-3">
              <Link href="/report-lost">
                <Button variant="outline" className="rounded-xl border-slate-200 h-12 px-6 font-bold text-rose-500 hover:bg-rose-50 hover:text-rose-600 transition-all">
                  <Tag className="mr-2 h-4 w-4" /> Report Lost
                </Button>
              </Link>
              <Link href="/report-found">
                <Button variant="outline" className="rounded-xl border-slate-200 h-12 px-6 font-bold text-teal-600 hover:bg-teal-50 hover:text-teal-700 transition-all">
                  <PlusCircle className="mr-2 h-4 w-4" /> Report Found
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Controls */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="bg-white border-slate-200 rounded-[2rem] shadow-sm overflow-hidden">
                <CardHeader className="bg-slate-50/50 border-b border-slate-100 py-6">
                  <CardTitle className="text-sm font-black uppercase tracking-widest text-slate-400">Essential Options</CardTitle>
                </CardHeader>
                <CardContent className="p-2">
                  <nav className="space-y-1">
                    <button className="w-full flex items-center space-x-3 p-4 bg-primary/5 text-primary rounded-2xl font-bold text-left transition-all">
                      <LayoutDashboard className="h-5 w-5" />
                      <span>Overview</span>
                    </button>
                    <Link href="/recent" className="block">
                      <button className="w-full flex items-center space-x-3 p-4 text-slate-500 hover:bg-slate-50 rounded-2xl font-bold text-left transition-all">
                        <History className="h-5 w-5" />
                        <span>Recent Activity</span>
                      </button>
                    </Link>
                    <Link href="/contact" className="block">
                      <button className="w-full flex items-center space-x-3 p-4 text-slate-500 hover:bg-slate-50 rounded-2xl font-bold text-left transition-all">
                        <Settings className="h-5 w-5" />
                        <span>Support Center</span>
                      </button>
                    </Link>
                  </nav>
                </CardContent>
              </Card>

              {/* Stats Card */}
              <Card className="bg-indigo-600 border-none rounded-[2rem] shadow-xl text-white p-8 relative overflow-hidden">
                <div className="relative z-10">
                  <p className="text-indigo-200 font-bold text-sm uppercase tracking-widest mb-2">Total Impact</p>
                  <div className="text-4xl font-black mb-4">{(foundItems?.length || 0) + (lostItems?.length || 0)}</div>
                  <p className="text-indigo-100 text-sm font-medium leading-relaxed opacity-80">Reports contributed to the campus community.</p>
                </div>
                <div className="absolute -right-8 -bottom-8 bg-white/10 w-32 h-32 rounded-full blur-2xl" />
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <Tabs defaultValue="found" className="space-y-8">
                <TabsList className="bg-white border border-slate-200 p-1.5 h-16 rounded-2xl shadow-sm">
                  <TabsTrigger value="found" className="rounded-xl px-8 h-full data-[state=active]:bg-teal-500 data-[state=active]:text-white font-bold transition-all">
                    My Found Items ({(foundItems?.length || 0)})
                  </TabsTrigger>
                  <TabsTrigger value="lost" className="rounded-xl px-8 h-full data-[state=active]:bg-rose-500 data-[state=active]:text-white font-bold transition-all">
                    My Lost Reports ({(lostItems?.length || 0)})
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="found" className="space-y-6 outline-none">
                  {foundLoading ? (
                    <div className="flex justify-center py-20">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500" />
                    </div>
                  ) : foundItems && foundItems.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {foundItems.map((item: any) => (
                        <ItemReportCard key={item.id} item={item} type="found" />
                      ))}
                    </div>
                  ) : (
                    <EmptyState type="found" />
                  )}
                </TabsContent>

                <TabsContent value="lost" className="space-y-6 outline-none">
                  {lostLoading ? (
                    <div className="flex justify-center py-20">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-rose-500" />
                    </div>
                  ) : lostItems && lostItems.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {lostItems.map((item: any) => (
                        <ItemReportCard key={item.id} item={item} type="lost" />
                      ))}
                    </div>
                  ) : (
                    <EmptyState type="lost" />
                  )}
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function ItemReportCard({ item, type }: { item: any, type: "found" | "lost" }) {
  const accentColor = type === "found" ? "teal" : "rose";
  
  return (
    <Card className="bg-white border-slate-200 hover:border-slate-300 transition-all rounded-3xl overflow-hidden group shadow-sm hover:shadow-md">
      <CardHeader className="p-6 pb-4">
        <div className="flex justify-between items-start mb-2">
          <Badge variant="outline" className={`bg-${accentColor}-50 text-${accentColor}-600 border-${accentColor}-100 px-3 py-1 rounded-lg`}>
            {item.category || "Item"}
          </Badge>
          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            {item.createdAt?.toDate ? item.createdAt.toDate().toLocaleDateString() : "Just now"}
          </div>
        </div>
        <CardTitle className="text-xl font-brand font-black text-slate-900 line-clamp-1">{item.itemName}</CardTitle>
      </CardHeader>
      <CardContent className="px-6 pb-6 space-y-4">
        <div className="space-y-2 text-sm text-slate-500">
          <div className="flex items-center">
            <MapPin className={`h-4 w-4 mr-2 text-${accentColor}-500 opacity-70`} />
            <span className="font-medium truncate">{item.location}</span>
          </div>
          <div className="flex items-center">
            <Calendar className={`h-4 w-4 mr-2 text-${accentColor}-500 opacity-70`} />
            <span className="font-medium">{item.dateFound || item.dateLost}</span>
          </div>
        </div>
        <div className="pt-4 border-t border-slate-100">
          <Link href={`/report-success?id=${item.id}&type=${type}`}>
            <Button variant="ghost" className={`w-full text-${accentColor}-600 hover:bg-${accentColor}-50 hover:text-${accentColor}-700 font-bold rounded-xl`}>
              View Details <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

function EmptyState({ type }: { type: "found" | "lost" }) {
  return (
    <div className="text-center py-20 bg-white rounded-[2.5rem] border-2 border-dashed border-slate-200">
      <div className={`h-16 w-16 mx-auto mb-6 rounded-2xl bg-${type === 'found' ? 'teal' : 'rose'}-50 flex items-center justify-center text-${type === 'found' ? 'teal' : 'rose'}-400`}>
        {type === "found" ? <PackageSearch className="h-8 w-8" /> : <Tag className="h-8 w-8" />}
      </div>
      <h3 className="text-2xl font-brand font-bold mb-2 text-slate-900">No {type} reports yet</h3>
      <p className="text-slate-500 mb-8 max-w-xs mx-auto">Your reports will appear here once you've contributed to the community history.</p>
      <Link href={type === "found" ? "/report-found" : "/report-lost"}>
        <Button className="rounded-xl font-bold px-8">Submit Your First Report</Button>
      </Link>
    </div>
  );
}
