"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Tag, Info, Calendar, Phone, Send, Loader2, Layers, MapPin } from "lucide-react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useFirestore, useUser } from "@/firebase";
import { useRouter } from "next/navigation";
import { toast } from "@/hooks/use-toast";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError, type SecurityRuleContext } from "@/firebase/errors";

export default function ReportLostPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [category, setCategory] = useState("Other");
  const [today, setToday] = useState("");
  const db = useFirestore();
  const { user } = useUser();
  const router = useRouter();

  useEffect(() => {
    // Get local date in YYYY-MM-DD format
    const localToday = new Date().toLocaleDateString('en-CA');
    setToday(localToday);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!db) return;

    const formData = new FormData(e.currentTarget);
    const dateLost = formData.get("dateLost") as string;

    // Validation: Date cannot be in the future
    if (dateLost > today) {
      toast({
        variant: "destructive",
        title: "Invalid Date",
        description: "The date lost cannot be in the future.",
      });
      return;
    }

    setIsSubmitting(true);
    const itemData = {
      itemName: formData.get("itemName"),
      description: formData.get("description"),
      location: formData.get("location"),
      category: category,
      dateLost: dateLost,
      contact: formData.get("contact"),
      userId: user?.uid || "anonymous",
      createdAt: serverTimestamp(),
    };
    
    const collectionRef = collection(db, "lost_items");

    addDoc(collectionRef, itemData)
      .then((docRef) => {
        toast({
          title: "Report Submitted!",
          description: "Your entry has been added to the campus history.",
        });
        router.push(`/report-success?id=${docRef.id}&type=lost`);
      })
      .catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
          path: collectionRef.path,
          operation: 'create',
          requestResourceData: itemData,
        } satisfies SecurityRuleContext);

        errorEmitter.emit('permission-error', permissionError);
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      
      <main className="flex-1 pt-32 pb-20 relative">
        <div className="container mx-auto px-4 max-w-2xl relative z-10">
          <Link href="/" className="inline-flex items-center text-slate-500 hover:text-primary mb-8 transition-colors group">
            <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>

          <Card className="bg-white border-slate-200 shadow-xl rounded-[2.5rem] overflow-hidden">
            <CardHeader className="p-8 md:p-12 text-center border-b border-slate-50">
              <div className="mx-auto w-16 h-16 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center mb-6">
                <Tag className="h-8 w-8" />
              </div>
              <CardTitle className="text-3xl md:text-4xl font-brand font-black text-slate-900">Report Lost Item</CardTitle>
              <CardDescription className="text-slate-500 text-lg font-brand">
                Provide details about your lost item to help the community find it.
              </CardDescription>
            </CardHeader>
            
            <CardContent className="p-8 md:p-12">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="itemName" className="text-sm font-bold text-slate-700 flex items-center">
                      <Tag className="mr-2 h-4 w-4 text-rose-500" />
                      Item Name
                    </Label>
                    <Input 
                      id="itemName" 
                      name="itemName"
                      placeholder="e.g. Blue Hydro Flask" 
                      className="h-12 bg-slate-50 border-slate-200 focus:ring-primary rounded-xl"
                      required
                    />
                  </div>

                  <div className="space-y-3">
                    <Label className="text-sm font-bold text-slate-700 flex items-center">
                      <Layers className="mr-2 h-4 w-4 text-rose-500" />
                      Category
                    </Label>
                    <Select value={category} onValueChange={setCategory}>
                      <SelectTrigger className="h-12 bg-slate-50 border-slate-200 rounded-xl text-slate-900">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-slate-200 text-slate-900">
                        <SelectItem value="Electronics">Electronics</SelectItem>
                        <SelectItem value="Keys">Keys</SelectItem>
                        <SelectItem value="Accessories">Accessories</SelectItem>
                        <SelectItem value="Books">Books</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="description" className="text-sm font-bold text-slate-700 flex items-center">
                    <Info className="mr-2 h-4 w-4 text-rose-500" />
                    Item Description
                  </Label>
                  <Textarea 
                    id="description" 
                    name="description"
                    placeholder="Provide details: Brand, Colour, Special Marks" 
                    className="min-h-[120px] bg-slate-50 border-slate-200 focus:ring-primary rounded-xl resize-none"
                    required
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="location" className="text-sm font-bold text-slate-700 flex items-center">
                    <MapPin className="mr-2 h-4 w-4 text-rose-500" />
                    Last Seen Location
                  </Label>
                  <Input 
                    id="location" 
                    name="location"
                    placeholder="e.g. Cafeteria or Main Hall" 
                    className="h-12 bg-slate-50 border-slate-200 focus:ring-primary rounded-xl"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="dateLost" className="text-sm font-bold text-slate-700 flex items-center">
                      <Calendar className="mr-2 h-4 w-4 text-rose-500" />
                      Date Lost
                    </Label>
                    <Input 
                      id="dateLost" 
                      name="dateLost"
                      type="date"
                      max={today}
                      className="h-12 bg-slate-50 border-slate-200 focus:ring-primary rounded-xl"
                      required
                    />
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="contact" className="text-sm font-bold text-slate-700 flex items-center">
                      <Phone className="mr-2 h-4 w-4 text-rose-500" />
                      Contact Info
                    </Label>
                    <Input 
                      id="contact" 
                      name="contact"
                      placeholder="Email or Phone Number" 
                      className="h-12 bg-slate-50 border-slate-200 focus:ring-primary rounded-xl"
                      required
                    />
                  </div>
                </div>

                <div className="pt-6">
                  <Button 
                    type="submit"
                    size="lg" 
                    disabled={isSubmitting}
                    className="h-16 w-full text-xl font-bold rounded-2xl shadow-[0_8px_0_#e11d48] hover:shadow-[0_10px_0_#e11d48] active:shadow-none active:translate-y-2 transition-all duration-75 bg-rose-500 text-white"
                  >
                    {isSubmitting ? (
                      <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                    ) : (
                      <Send className="mr-2 h-6 w-6" />
                    )}
                    {isSubmitting ? "Submitting..." : "Submit Report"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
