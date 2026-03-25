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
    <header className="fixed top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <div className="flex items-center">
          {/* Mobile Menu */}
          <Button variant="ghost" size="icon" className="mr-2 md:hidden rounded-xl shrink-0">
            <Menu className="h-6 w-6" />
          </Button>

          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 mr-4 lg:mr-8 group shrink-0">
            <div className="bg-primary text-primary-foreground p-2 rounded-xl shadow-lg shadow-primary/20 group-hover:scale-105 transition-all duration-300">
              <PackageSearch className="h-6 w-6" />
            </div>
            <div className="text-xl font-brand font-black tracking-tighter text-slate-900 hidden sm:block">
              CampusFinder
            </div>
          </Link>
        </div>

        {/* Search Bar - Hidden on small mobile to avoid overlap */}
        <div className="relative flex-1 max-w-md mx-4 hidden md:block group">
          <Input
            type="search"
            placeholder="Search for items..."
            className="w-full bg-slate-50 border-slate-200 focus-visible:ring-primary h-11 rounded-2xl pl-11"
          />
          <Search className="absolute left-4 top-3 h-5 w-5 text-slate-400" />
        </div>

        {/* Actions */}
        <nav className="flex items-center space-x-3 shrink-0">
          <div className="hidden lg:flex items-center space-x-1 mr-2">
            <Link href="/recent">
              <Button variant="ghost" className="text-sm font-bold h-10 px-4 rounded-xl text-slate-600 hover:text-primary transition-colors">History</Button>
            </Link>
            <Link href="/guidelines">
              <Button variant="ghost" className="text-sm font-bold h-10 px-4 rounded-xl text-slate-600 hover:text-primary transition-colors">Guidelines</Button>
            </Link>
          </div>
          
          <Button variant="ghost" size="icon" className="relative rounded-xl h-10 w-10 hover:bg-slate-100 transition-colors hidden sm:flex">
            <Bell className="h-5 w-5 text-slate-600" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
          </Button>

          {!loading && (
            user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0 overflow-hidden ring-2 ring-slate-100 hover:ring-primary transition-all">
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
                    <User className="mr-2 h-4 w-4" /> My Reports
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="rounded-xl mx-1 my-1 cursor-pointer font-bold text-rose-500 focus:text-rose-500">
                    <LogOut className="mr-2 h-4 w-4" /> Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button onClick={handleLogin} className="rounded-xl font-bold bg-primary text-white hover:bg-primary/90 h-10 px-5 shadow-lg shadow-primary/20">
                <LogIn className="mr-2 h-4 w-4" />
                Sign In
              </Button>
            )
          )}
        </nav>
      </div>
    </header>
  );
}