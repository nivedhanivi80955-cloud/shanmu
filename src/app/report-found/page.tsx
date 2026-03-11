
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, PlusCircle, Info, Calendar, Phone, Send, MapPin, Loader2, Layers } from "lucide-react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useFirestore } from "@/firebase";
import { useRouter } from "next/navigation";
import { toast } from "@/hooks/use-toast";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError, type SecurityRuleContext } from "@/firebase/errors";

export default function ReportFoundPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [category, setCategory] = useState("Other");
  const db = useFirestore();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!db) return;

    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const itemData = {
      itemName: formData.get("itemName"),
      description: formData.get("description"),
      location: formData.get("location"),
      category: category,
      dateFound: formData.get("dateFound"),
      contact: formData.get("contact"),
      createdAt: serverTimestamp(),
    };
    
    const collectionRef = collection(db, "found_items");

    addDoc(collectionRef, itemData)
      .then(() => {
        toast({
          title: "Success!",
          description: "Your found item report has been submitted.",
        });
        router.push("/recent");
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
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-32 pb-20 relative">
        <div className="container mx-auto px-4 max-w-2xl relative z-10">
          <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-white mb-8 transition-colors group">
            <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>

          <Card className="bg-white/5 backdrop-blur-xl border-white/10 shadow-2xl rounded-[2.5rem] overflow-hidden">
            <CardHeader className="p-8 md:p-12 text-center border-b border-white/5">
              <div className="mx-auto w-16 h-16 bg-teal-500/20 text-teal-400 rounded-2xl flex items-center justify-center mb-6">
                <PlusCircle className="h-8 w-8" />
              </div>
              <CardTitle className="text-3xl md:text-4xl font-bold text-white mb-2">Report Found Item</CardTitle>
              <CardDescription className="text-muted-foreground text-lg">
                Found something? Help it find its way home.
              </CardDescription>
            </CardHeader>
            
            <CardContent className="p-8 md:p-12">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Item Name */}
                  <div className="space-y-3">
                    <Label htmlFor="itemName" className="text-base font-semibold text-white flex items-center">
                      <PlusCircle className="mr-2 h-4 w-4 text-teal-400" />
                      Item Name
                    </Label>
                    <Input 
                      id="itemName" 
                      name="itemName"
                      placeholder="e.g. Black Umbrella" 
                      className="h-12 bg-white/5 border-white/10 focus:ring-primary rounded-xl"
                      required
                    />
                  </div>

                  {/* Category */}
                  <div className="space-y-3">
                    <Label className="text-base font-semibold text-white flex items-center">
                      <Layers className="mr-2 h-4 w-4 text-teal-400" />
                      Category
                    </Label>
                    <Select value={category} onValueChange={setCategory}>
                      <SelectTrigger className="h-12 bg-white/5 border-white/10 rounded-xl text-white">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent className="bg-zinc-900 border-white/10 text-white">
                        <SelectItem value="Electronics">Electronics</SelectItem>
                        <SelectItem value="Keys">Keys</SelectItem>
                        <SelectItem value="Accessories">Accessories</SelectItem>
                        <SelectItem value="Books">Books</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-3">
                  <Label htmlFor="description" className="text-base font-semibold text-white flex items-center">
                    <Info className="mr-2 h-4 w-4 text-teal-400" />
                    Item Description
                  </Label>
                  <Textarea 
                    id="description" 
                    name="description"
                    placeholder="Details: Brand, Colour, Special Marks" 
                    className="min-h-[120px] bg-white/5 border-white/10 focus:ring-primary rounded-xl resize-none"
                    required
                  />
                </div>

                {/* Location Found */}
                <div className="space-y-3">
                  <Label htmlFor="location" className="text-base font-semibold text-white flex items-center">
                    <MapPin className="mr-2 h-4 w-4 text-teal-400" />
                    Where was it found?
                  </Label>
                  <Input 
                    id="location" 
                    name="location"
                    placeholder="e.g. Library Level 3" 
                    className="h-12 bg-white/5 border-white/10 focus:ring-primary rounded-xl"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Date Found */}
                  <div className="space-y-3">
                    <Label htmlFor="dateFound" className="text-base font-semibold text-white flex items-center">
                      <Calendar className="mr-2 h-4 w-4 text-teal-400" />
                      Date Found
                    </Label>
                    <Input 
                      id="dateFound" 
                      name="dateFound"
                      type="date"
                      className="h-12 bg-white/5 border-white/10 focus:ring-primary rounded-xl text-white"
                      required
                    />
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-3">
                    <Label htmlFor="contact" className="text-base font-semibold text-white flex items-center">
                      <Phone className="mr-2 h-4 w-4 text-teal-400" />
                      Your Contact Info
                    </Label>
                    <Input 
                      id="contact" 
                      name="contact"
                      placeholder="Email or Phone" 
                      className="h-12 bg-white/5 border-white/10 focus:ring-primary rounded-xl"
                      required
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-6">
                  <Button 
                    type="submit"
                    size="lg" 
                    disabled={isSubmitting}
                    className="h-16 w-full text-xl font-bold rounded-2xl shadow-[0_8px_0_rgb(80,180,170)] hover:shadow-[0_10px_0_rgb(80,180,170)] active:shadow-none active:translate-y-2 transition-all duration-75 bg-gradient-to-b from-teal-300 to-teal-400 text-white border-b-4 border-teal-500"
                  >
                    {isSubmitting ? (
                      <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                    ) : (
                      <Send className="mr-2 h-6 w-6" />
                    )}
                    {isSubmitting ? "Submitting..." : "Submit Found Item"}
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
