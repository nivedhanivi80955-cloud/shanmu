
"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, PlusCircle, Info, Calendar, Camera, Phone, Send, MapPin } from "lucide-react";

export default function ReportFoundPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Found item report submitted! Thank you for helping the community.");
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
                {/* Item Name */}
                <div className="space-y-3">
                  <Label htmlFor="itemName" className="text-base font-semibold text-white flex items-center">
                    <PlusCircle className="mr-2 h-4 w-4 text-teal-400" />
                    Item Name
                  </Label>
                  <Input 
                    id="itemName" 
                    placeholder="e.g. Black Umbrella, Keys with a red lanyard" 
                    className="h-12 bg-white/5 border-white/10 focus:ring-primary rounded-xl"
                    required
                  />
                </div>

                {/* Description */}
                <div className="space-y-3">
                  <Label htmlFor="description" className="text-base font-semibold text-white flex items-center">
                    <Info className="mr-2 h-4 w-4 text-teal-400" />
                    Item Description
                  </Label>
                  <Textarea 
                    id="description" 
                    placeholder="Details: Brand, Colour, Special Marks (e.g. 'Samsung earbuds, white case, slightly yellowed')" 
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
                    placeholder="e.g. Library Level 3, Near the Coffee Shop" 
                    className="h-12 bg-white/5 border-white/10 focus:ring-primary rounded-xl"
                    required
                  />
                </div>

                {/* Date Found */}
                <div className="space-y-3">
                  <Label htmlFor="dateFound" className="text-base font-semibold text-white flex items-center">
                    <Calendar className="mr-2 h-4 w-4 text-teal-400" />
                    Date Found
                  </Label>
                  <Input 
                    id="dateFound" 
                    type="date"
                    className="h-12 bg-white/5 border-white/10 focus:ring-primary rounded-xl text-white"
                    required
                  />
                </div>

                {/* Image Upload */}
                <div className="space-y-3">
                  <Label htmlFor="image" className="text-base font-semibold text-white flex items-center">
                    <Camera className="mr-2 h-4 w-4 text-teal-400" />
                    Upload Image (Optional)
                  </Label>
                  <Input 
                    id="image" 
                    type="file"
                    accept="image/*"
                    className="h-12 bg-white/5 border-white/10 focus:ring-primary rounded-xl file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-teal-500/20 file:text-teal-400 hover:file:bg-teal-500/30 transition-all"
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
                    placeholder="Your Email or Phone (to coordinate return)" 
                    className="h-12 bg-white/5 border-white/10 focus:ring-primary rounded-xl"
                    required
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-6">
                  <Button 
                    type="submit"
                    size="lg" 
                    className="h-16 w-full text-xl font-bold rounded-2xl shadow-[0_8px_0_rgb(150,210,200)] hover:shadow-[0_10px_0_rgb(150,210,200)] active:shadow-none active:translate-y-2 transition-all duration-75 bg-gradient-to-b from-teal-200 to-teal-300 text-teal-950 border-b-4 border-teal-400"
                  >
                    <Send className="mr-2 h-6 w-6" />
                    Submit Found Item
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl -z-10 pointer-events-none opacity-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary rounded-full blur-[120px]" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
