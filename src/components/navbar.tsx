
"use client";

import React from "react";
import Link from "next/link";
import { Search, ShoppingCart, User, MoreVertical, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-primary text-white shadow-md">
      <div className="container mx-auto flex h-16 items-center px-4 md:px-6">
        {/* Mobile Menu Trigger */}
        <Button variant="ghost" size="icon" className="mr-2 md:hidden text-white hover:bg-white/10">
          <Menu className="h-6 w-6" />
        </Button>

        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 mr-4 md:mr-8 group">
          <div className="text-2xl font-bold font-headline italic tracking-tighter transition-transform group-hover:scale-105">
            CommerceHub
          </div>
          <span className="hidden sm:inline-block text-xs font-bold text-accent italic">Plus</span>
        </Link>

        {/* Search Bar */}
        <div className="relative flex-1 max-w-2xl mx-auto hidden md:block">
          <Input
            type="search"
            placeholder="Search for products, brands and more"
            className="w-full bg-white text-foreground pl-4 pr-10 py-2 rounded shadow-inner border-none focus-visible:ring-secondary"
          />
          <Search className="absolute right-3 top-2.5 h-5 w-5 text-primary cursor-pointer" />
        </div>

        {/* Actions */}
        <nav className="flex items-center space-x-1 sm:space-x-4 md:ml-8">
          <Button variant="ghost" className="hidden lg:flex font-semibold text-white hover:bg-white hover:text-primary transition-all rounded px-8">
            Login
          </Button>
          <div className="hidden xl:flex font-semibold hover:text-accent cursor-pointer">
            Become a Seller
          </div>
          <div className="hidden lg:flex font-semibold items-center hover:text-accent cursor-pointer">
            More <MoreVertical className="ml-1 h-4 w-4" />
          </div>
          <Link href="/cart" className="flex items-center space-x-1 font-semibold hover:text-accent transition-colors">
            <ShoppingCart className="h-5 w-5" />
            <span className="hidden sm:inline">Cart</span>
          </Link>
          <Button variant="ghost" size="icon" className="md:hidden text-white">
            <User className="h-6 w-6" />
          </Button>
        </nav>
      </div>
      
      {/* Mobile Search - Visible only on small screens */}
      <div className="md:hidden px-4 pb-2">
        <div className="relative">
          <Input
            type="search"
            placeholder="Search for products"
            className="w-full bg-white text-foreground pl-4 pr-10 rounded border-none"
          />
          <Search className="absolute right-3 top-2.5 h-5 w-5 text-primary" />
        </div>
      </div>
    </header>
  );
}
