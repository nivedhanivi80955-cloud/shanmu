"use client";

import React from "react";
import Link from "next/link";
import { Search, User, Menu, Bell, PackageSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b shadow-sm">
      <div className="container mx-auto flex h-16 items-center px-4 md:px-6">
        {/* Mobile Menu */}
        <Button variant="ghost" size="icon" className="mr-2 md:hidden">
          <Menu className="h-6 w-6" />
        </Button>

        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 mr-8 group">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-xl shadow-sm group-hover:scale-110 transition-transform">
            <PackageSearch className="h-6 w-6" />
          </div>
          <div className="text-2xl font-black tracking-tighter text-primary">
            CampusFinder
          </div>
        </Link>

        {/* Search Bar */}
        <div className="relative flex-1 max-w-md mx-auto hidden md:block">
          <Input
            type="search"
            placeholder="Search for lost items..."
            className="w-full bg-muted border-none focus-visible:ring-primary pl-10 h-10 rounded-full"
          />
          <Search className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
        </div>

        {/* Actions */}
        <nav className="flex items-center space-x-2 md:ml-8">
          <Link href="/lost-items" className="hidden lg:block">
            <Button variant="ghost" className="text-sm font-semibold">Lost</Button>
          </Link>
          <Link href="/found-items" className="hidden lg:block">
            <Button variant="ghost" className="text-sm font-semibold">Found</Button>
          </Link>
          <Button variant="ghost" size="icon" className="relative rounded-full">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-white" />
          </Button>
          <div className="h-6 w-px bg-border mx-2 hidden sm:block" />
          <Button variant="ghost" size="icon" className="rounded-full border shadow-sm">
            <User className="h-5 w-5" />
          </Button>
        </nav>
      </div>
    </header>
  );
}
