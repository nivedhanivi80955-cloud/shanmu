
"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Menu, Bell, PackageSearch, LogIn, LogOut, User, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth, useUser } from "@/firebase";
import { signInWithPopup, GoogleAuthProvider, signOut } from "firebase/auth";
import { toast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Navbar() {
  const auth = useAuth();
  const { user, loading } = useUser();
  const router = useRouter();

  const handleLogin = async () => {
    if (!auth) return;
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      toast({
        title: "Welcome back!",
        description: "You've successfully signed in.",
      });
      router.push("/dashboard");
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Sign in failed",
        description: "Please try again later.",
      });
    }
  };

  const handleLogout = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
      toast({
        title: "Signed out",
        description: "See you again soon!",
      });
      router.push("/");
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Logout failed",
      });
    }
  };

  return (
    <header className="fixed top-0 z-50 w-full bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm">
      <div className="container mx-auto flex h-20 items-center px-4 md:px-6">
        {/* Mobile Menu */}
        <Button variant="ghost" size="icon" className="mr-2 md:hidden rounded-xl shrink-0">
          <Menu className="h-6 w-6" />
        </Button>

        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3 mr-4 lg:mr-8 group shrink-0">
          <div className="bg-primary text-primary-foreground p-2 rounded-2xl shadow-lg shadow-primary/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
            <PackageSearch className="h-6 w-6" />
          </div>
          <div className="text-xl lg:text-2xl font-brand font-black tracking-tighter text-slate-900 hidden sm:block">
            CampusFinder
          </div>
        </Link>

        {/* Search Bar */}
        <div className="relative flex-1 max-w-md mx-auto hidden md:block group px-4">
          <Input
            type="search"
            placeholder="Search items..."
            className="relative w-full bg-slate-50 border-slate-200 focus-visible:ring-primary h-11 rounded-2xl pl-12"
          />
          <Search className="absolute left-8 top-3 h-5 w-5 text-slate-400" />
        </div>

        {/* Actions */}
        <nav className="flex items-center space-x-2 lg:space-x-4 md:ml-4 lg:ml-8 shrink-0">
          <div className="hidden lg:flex items-center space-x-1">
            <Link href="/recent">
              <Button variant="ghost" className="text-sm font-bold h-10 px-4 rounded-xl text-slate-600 hover:bg-slate-100 hover:text-primary transition-colors">All Items</Button>
            </Link>
          </div>
          
          <Button variant="ghost" size="icon" className="relative rounded-xl h-11 w-11 hover:bg-slate-100 transition-colors hidden sm:flex">
            <Bell className="h-5 w-5 text-slate-600" />
            <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-accent rounded-full border-2 border-white animate-pulse" />
          </Button>

          {!loading && (
            user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-11 w-11 rounded-full p-0 overflow-hidden ring-2 ring-slate-100 hover:ring-primary transition-all">
                    <Avatar className="h-full w-full">
                      <AvatarImage src={user.photoURL || ""} alt={user.displayName || "User"} />
                      <AvatarFallback className="bg-primary/10 text-primary font-bold">
                        {user.displayName?.charAt(0) || <User className="h-5 w-5" />}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 mt-2 rounded-2xl border-slate-200 shadow-xl" align="end">
                  <DropdownMenuLabel className="font-brand font-bold px-4 py-3">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm text-slate-900 leading-none">{user.displayName}</p>
                      <p className="text-xs text-slate-500 font-normal leading-none">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="rounded-xl mx-1 my-1 cursor-pointer font-bold text-slate-600" onClick={() => router.push("/dashboard")}>
                    <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem className="rounded-xl mx-1 my-1 cursor-pointer font-bold text-slate-600">
                    <User className="mr-2 h-4 w-4" /> Profile Info
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="rounded-xl mx-1 my-1 cursor-pointer font-bold text-rose-500 focus:text-rose-500">
                    <LogOut className="mr-2 h-4 w-4" /> Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button onClick={handleLogin} variant="outline" className="rounded-xl font-bold border-slate-200 hover:bg-slate-50 text-slate-700 h-11 px-4">
                <LogIn className="mr-2 h-4 w-4" />
                <span className="hidden sm:inline">Sign In</span>
              </Button>
            )
          )}
        </nav>
      </div>
    </header>
  );
}
