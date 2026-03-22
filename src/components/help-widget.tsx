
"use client";

import React from "react";
import Link from "next/link";
import { HelpCircle, MessageCircle, FileText, Shield } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";

export function HelpWidget() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Popover>
        <PopoverTrigger asChild>
          <Button 
            size="icon" 
            className="h-14 w-14 rounded-full shadow-2xl hover:scale-110 transition-transform bg-primary text-primary-foreground border-none"
          >
            <HelpCircle className="h-8 w-8" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80 p-0 mr-6 mb-2 overflow-hidden rounded-2xl border-none shadow-2xl">
          <div className="bg-primary p-6 text-primary-foreground">
            <h3 className="text-xl font-bold font-brand">How can we help?</h3>
            <p className="text-sm opacity-80 font-brand">CampusFinder Support Center</p>
          </div>
          <div className="p-2 bg-background">
            <Link href="/guidelines" className="block">
              <button className="w-full flex items-center space-x-3 p-3 hover:bg-muted rounded-xl transition-colors text-left group">
                <div className="p-2 bg-secondary/10 text-secondary rounded-lg group-hover:bg-secondary group-hover:text-white transition-colors">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-bold text-sm font-brand text-slate-900">Guidelines</p>
                  <p className="text-xs text-muted-foreground font-brand">How to report items safely</p>
                </div>
              </button>
            </Link>
            <Link href="/contact" className="block">
              <button className="w-full flex items-center space-x-3 p-3 hover:bg-muted rounded-xl transition-colors text-left group">
                <div className="p-2 bg-primary/10 text-primary rounded-lg group-hover:bg-primary group-hover:text-white transition-colors">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-bold text-sm font-brand text-slate-900">Contact Support</p>
                  <p className="text-xs text-muted-foreground font-brand">Talk to a student moderator</p>
                </div>
              </button>
            </Link>
            <Link href="/guidelines#privacy" className="block">
              <button className="w-full flex items-center space-x-3 p-3 hover:bg-muted rounded-xl transition-colors text-left group">
                <div className="p-2 bg-accent/10 text-accent rounded-lg group-hover:bg-accent group-hover:text-white transition-colors">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-bold text-sm font-brand text-slate-900">Privacy & Safety</p>
                  <p className="text-xs text-muted-foreground font-brand">Your data security on campus</p>
                </div>
              </button>
            </Link>
          </div>
          <div className="bg-muted p-3 text-center">
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest font-brand">Available 24/7 for students</p>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
