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
  MapPin, 
  Calendar,
  ArrowRight,
  ShieldCheck,
  Clock,
  LayoutDashboard,
  Bell,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
        <Card className="max-w-md w-full p-8 text-center space-y-6 shadow-2xl border-none rounded-[2rem]">
          <div className="bg-primary/10 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto text-primary">
            <ShieldCheck className="h-10 w-10" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-brand font-black text-slate-900">Dashboard Locked</h1>
            <p className="text-slate-500 font-brand">Please sign in with your university account to manage your personal reports.</p>
          </div>
          <Link href="/" className="block">
            <Button className="w-full h-12 rounded-xl font-bold text-lg">Return to Login</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      
      <main className="flex-1 pt-32 pb-20">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Dashboard Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-4">
              <div className="inline-flex items-center px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-bold tracking-tight">
                <Bell className="mr-2 h-4 w-4" /> Personal Hub
              </div>
              <h1 className="text-4xl md:text-5xl font-brand font-black text-slate-900 tracking-tight">
                Welcome back, {user.displayName?.split(' ')[0] || "Student"}!
              </h1>
              <p className="text-slate-500 font-brand text-lg max-w-lg">
                Manage your discovery reports and monitor your lost items in real-time.
              </p>
            </div>
            
            <div className="flex gap-3">
              <Link href="/report-lost">
                <Button variant="outline" className="rounded-xl h-12 px-6 font-bold border-rose-100 text-rose-500 hover:bg-rose-50 transition-all">
                  <Tag className="mr-2 h-4 w-4" /> Lost Item
                </Button>
              </Link>
              <Link href="/report-found">
                <Button className="rounded-xl h-12 px-6 font-bold bg-teal-500 hover:bg-teal-600 text-white shadow-lg shadow-teal-500/20">
                  <PlusCircle className="mr-2 h-4 w-4" /> Found Item
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar: Essential Options */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="border-none shadow-sm rounded-[2rem] overflow-hidden bg-white">
                <div className="p-6 bg-slate-50/50 border-b">
                  <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Essential Options</h3>
                </div>
                <div className="p-3 space-y-1">
                  <button className="w-full flex items-center space-x-3 p-4 bg-primary text-white rounded-2xl font-bold text-left transition-all shadow-lg shadow-primary/20">
                    <LayoutDashboard className="h-5 w-5" />
                    <span>Overview</span>
                  </button>
                  <Link href="/recent" className="block">
                    <button className="w-full flex items-center space-x-3 p-4 text-slate-600 hover:bg-slate-50 rounded-2xl font-bold text-left transition-all group">
                      <History className="h-5 w-5 group-hover:text-primary" />
                      <span>Campus History</span>
                    </button>
                  </Link>
                  <Link href="/contact" className="block">
                    <button className="w-full flex items-center space-x-3 p-4 text-slate-600 hover:bg-slate-50 rounded-2xl font-bold text-left transition-all group">
                      <Settings className="h-5 w-5 group-hover:text-primary" />
                      <span>Support Center</span>
                    </button>
                  </Link>
                </div>
              </Card>

              {/* Stats Card */}
              <Card className="bg-slate-900 border-none rounded-[2rem] shadow-xl text-white p-8 relative overflow-hidden">
                <div className="relative z-10">
                  <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-1">Current Activity</p>
                  <div className="text-4xl font-black mb-4">{(foundItems?.length || 0) + (lostItems?.length || 0)}</div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold text-teal-400">
                      <span>Found Submissions</span>
                      <span>{foundItems?.length || 0}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-rose-400">
                      <span>Lost Reports</span>
                      <span>{lostItems?.length || 0}</span>
                    </div>
                  </div>
                </div>
                <div className="absolute -right-12 -bottom-12 bg-primary/20 w-40 h-40 rounded-full blur-3xl" />
              </Card>
            </div>

            {/* Main Content: Reports Feed */}
            <div className="lg:col-span-3">
              <Tabs defaultValue="found" className="space-y-8">
                <TabsList className="bg-white border-none p-1.5 h-16 rounded-2xl shadow-sm inline-flex">
                  <TabsTrigger value="found" className="rounded-xl px-10 h-full data-[state=active]:bg-teal-500 data-[state=active]:text-white font-bold transition-all">
                    Found ({(foundItems?.length || 0)})
                  </TabsTrigger>
                  <TabsTrigger value="lost" className="rounded-xl px-10 h-full data-[state=active]:bg-rose-500 data-[state=active]:text-white font-bold transition-all">
                    Lost ({(lostItems?.length || 0)})
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="found" className="space-y-6 outline-none animate-in fade-in slide-in-from-bottom-2 duration-300">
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

                <TabsContent value="lost" className="space-y-6 outline-none animate-in fade-in slide-in-from-bottom-2 duration-300">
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
  const isFound = type === "found";
  const accentBase = isFound ? "teal" : "rose";
  
  return (
    <Card className="bg-white border-none shadow-sm hover:shadow-md transition-all rounded-[2rem] overflow-hidden group">
      <div className={`h-2 w-full ${isFound ? 'bg-teal-500' : 'bg-rose-500'}`} />
      <div className="p-8 space-y-6">
        <div className="flex justify-between items-start">
          <Badge variant="outline" className={`${isFound ? 'bg-teal-50 text-teal-600 border-teal-100' : 'bg-rose-50 text-rose-600 border-rose-100'} px-3 py-1 rounded-lg font-bold`}>
            {item.category || "Item"}
          </Badge>
          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest flex items-center">
            <Clock className="h-3 w-3 mr-1" />
            {item.createdAt?.toDate ? item.createdAt.toDate().toLocaleDateString() : "Active"}
          </div>
        </div>
        
        <div className="space-y-2">
          <h3 className="text-2xl font-brand font-black text-slate-900 group-hover:text-primary transition-colors">{item.itemName}</h3>
          <div className="flex items-center text-sm text-slate-500 font-medium">
            <MapPin className="h-4 w-4 mr-2 opacity-50" />
            {item.location}
          </div>
        </div>

        <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
          <div className="flex items-center text-xs font-bold text-slate-400">
            {isFound ? (
              <CheckCircle2 className="h-4 w-4 mr-2 text-teal-500" />
            ) : (
              <AlertCircle className="h-4 w-4 mr-2 text-rose-500" />
            )}
            Status: Active
          </div>
          <Link href={`/report-success?id=${item.id}&type=${type}`}>
            <Button variant="ghost" size="sm" className="font-bold text-primary hover:bg-primary/5 rounded-xl">
              Details <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}

function EmptyState({ type }: { type: "found" | "lost" }) {
  const isFound = type === "found";
  return (
    <Card className="text-center py-24 bg-white border-2 border-dashed border-slate-100 rounded-[3rem]">
      <div className={`h-20 w-20 mx-auto mb-6 rounded-3xl ${isFound ? 'bg-teal-50 text-teal-400' : 'bg-rose-50 text-rose-400'} flex items-center justify-center`}>
        {isFound ? <PackageSearch className="h-10 w-10" /> : <Tag className="h-10 w-10" />}
      </div>
      <h3 className="text-2xl font-brand font-black mb-2 text-slate-900">No {type} reports yet</h3>
      <p className="text-slate-500 mb-10 max-w-xs mx-auto font-medium">Your reported items will appear here for tracking and management.</p>
      <Link href={isFound ? "/report-found" : "/report-lost"}>
        <Button className="rounded-xl font-bold h-12 px-10 shadow-lg">Submit First Report</Button>
      </Link>
    </Card>
  );
}