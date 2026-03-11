"use client";

import React from "react";
import Link from "next/link";
import { Search, User, Menu, Bell, PackageSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full bg-background/60 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20">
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
          <div className="text-2xl font-black tracking-tighter text-white">
            CampusFinder
          </div>
        </Link>

        {/* Search Bar */}
        <div className="relative flex-1 max-w-md mx-auto hidden md:block group">
          <div className="absolute inset-0 bg-primary/20 blur opacity-0 group-focus-within:opacity-100 transition-opacity rounded-2xl" />
          <Input
            type="search"
            placeholder="Search items..."
            className="relative w-full bg-white/5 border-white/10 focus-visible:ring-primary h-12 rounded-2xl pl-12"
          />
          <Search className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
        </div>

        {/* Actions */}
        <nav className="flex items-center space-x-4 md:ml-8">
          <div className="hidden lg:flex items-center space-x-1">
            <Link href="/lost-items">
              <Button variant="ghost" className="text-sm font-bold h-10 px-4 rounded-xl hover:bg-white/10">Lost</Button>
            </Link>
            <Link href="/found-items">
              <Button variant="ghost" className="text-sm font-bold h-10 px-4 rounded-xl hover:bg-white/10">Found</Button>
            </Link>
          </div>
          <Button variant="ghost" size="icon" className="relative rounded-xl h-11 w-11 hover:bg-white/10">
            <Bell className="h-5 w-5" />
            <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-accent rounded-full border-2 border-background animate-pulse" />
          </Button>
          <div className="h-8 w-px bg-white/10 mx-2 hidden sm:block" />
          <Button variant="outline" className="h-11 rounded-xl border-white/10 bg-white/5 hover:bg-white/10 font-bold">
            <User className="h-5 w-5 mr-2" />
            Sign In
          </Button>
        </nav>
      </div>
    </header>
  );
}