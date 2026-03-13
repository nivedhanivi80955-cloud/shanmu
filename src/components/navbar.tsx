"use client";

import React from "react";
import Link from "next/link";
import { Search, Menu, Bell, PackageSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm">
      <div className="container mx-auto flex h-20 items-center px-4 md:px-6">
        {/* Mobile Menu */}
        <Button variant="ghost" size="icon" className="mr-2 md:hidden rounded-xl">
          <Menu className="h-6 w-6" />
        </Button>

        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3 mr-8 group">
          <div className="bg-primary text-primary-foreground p-2 rounded-2xl shadow-lg shadow-primary/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
            <PackageSearch className="h-6 w-6" />
          </div>
          <div className="text-2xl font-brand font-black tracking-tighter text-slate-900">
            CampusFinder
          </div>
        </Link>

        {/* Search Bar */}
        <div className="relative flex-1 max-w-md mx-auto hidden md:block group">
          <Input
            type="search"
            placeholder="Search items..."
            className="relative w-full bg-slate-50 border-slate-200 focus-visible:ring-primary h-12 rounded-2xl pl-12"
          />
          <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
        </div>

        {/* Actions */}
        <nav className="flex items-center space-x-4 md:ml-8">
          <div className="hidden lg:flex items-center space-x-1">
            <Link href="/recent">
              <Button variant="ghost" className="text-sm font-bold h-10 px-4 rounded-xl text-slate-600 hover:bg-slate-100 hover:text-primary transition-colors">All Items</Button>
            </Link>
          </div>
          <Button variant="ghost" size="icon" className="relative rounded-xl h-11 w-11 hover:bg-slate-100 transition-colors">
            <Bell className="h-5 w-5 text-slate-600" />
            <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-accent rounded-full border-2 border-white animate-pulse" />
          </Button>
        </nav>
      </div>
    </header>
  );
}