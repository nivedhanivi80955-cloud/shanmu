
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
import { ArrowLeft, Send, Loader2, MessageSquare, Mail, User } from "lucide-react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useFirestore, useUser } from "@/firebase";
import { toast } from "@/hooks/use-toast";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError, type SecurityRuleContext } from "@/firebase/errors";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const db = useFirestore();
  const { user } = useUser();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!db) return;

    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const ticketData = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
      userId: user?.uid || "anonymous",
      createdAt: serverTimestamp(),
    };
    
    const collectionRef = collection(db, "support_tickets");

    addDoc(collectionRef, ticketData)
      .then(() => {
        toast({
          title: "Message Sent!",
          description: "Our student moderator team will get back to you soon.",
        });
        (e.target as HTMLFormElement).reset();
      })
      .catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
          path: collectionRef.path,
          operation: 'create',
          requestResourceData: ticketData,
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
          <Link href="/guidelines" className="inline-flex items-center text-slate-500 hover:text-primary mb-8 transition-colors group">
            <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to Guidelines
          </Link>

          <Card className="bg-white border-slate-200 shadow-xl rounded-[2.5rem] overflow-hidden">
            <CardHeader className="p-8 md:p-12 text-center border-b border-slate-50">
              <div className="mx-auto w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                <MessageSquare className="h-8 w-8" />
              </div>
              <CardTitle className="text-3xl md:text-4xl font-brand font-black text-slate-900">Contact Support</CardTitle>
              <CardDescription className="text-slate-500 text-lg font-brand">
                Need help with a recovery or have a platform question?
              </CardDescription>
            </CardHeader>
            
            <CardContent className="p-8 md:p-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-bold text-slate-700 flex items-center">
                      <User className="mr-2 h-4 w-4 text-indigo-500" />
                      Full Name
                    </Label>
                    <Input 
                      id="name" 
                      name="name"
                      placeholder="Jane Doe" 
                      className="h-12 bg-slate-50 border-slate-200 focus:ring-primary rounded-xl"
                      defaultValue={user?.displayName || ""}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-bold text-slate-700 flex items-center">
                      <Mail className="mr-2 h-4 w-4 text-indigo-500" />
                      Email Address
                    </Label>
                    <Input 
                      id="email" 
                      name="email"
                      type="email"
                      placeholder="name@university.edu" 
                      className="h-12 bg-slate-50 border-slate-200 focus:ring-primary rounded-xl"
                      defaultValue={user?.email || ""}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-sm font-bold text-slate-700">Subject</Label>
                  <Input 
                    id="subject" 
                    name="subject"
                    placeholder="e.g. Question about verification" 
                    className="h-12 bg-slate-50 border-slate-200 focus:ring-primary rounded-xl"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm font-bold text-slate-700">How can we help?</Label>
                  <Textarea 
                    id="message" 
                    name="message"
                    placeholder="Describe your situation in detail..." 
                    className="min-h-[150px] bg-slate-50 border-slate-200 focus:ring-primary rounded-xl resize-none"
                    required
                  />
                </div>

                <div className="pt-4">
                  <Button 
                    type="submit"
                    size="lg" 
                    disabled={isSubmitting}
                    className="h-14 w-full text-lg font-bold rounded-2xl shadow-[0_6px_0_#4338ca] hover:shadow-[0_8px_0_#4338ca] active:shadow-none active:translate-y-1 transition-all duration-75 bg-indigo-600 text-white"
                  >
                    {isSubmitting ? (
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    ) : (
                      <Send className="mr-2 h-5 w-5" />
                    )}
                    {isSubmitting ? "Sending..." : "Send Message"}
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
