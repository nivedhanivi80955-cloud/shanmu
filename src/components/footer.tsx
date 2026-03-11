"use client";

import React from "react";
import Link from "next/link";
import { Facebook, Twitter, Instagram, Github, PackageSearch, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-black/40 border-t border-white/10 py-20 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-3 mb-8">
              <div className="bg-primary text-primary-foreground p-2 rounded-2xl">
                <PackageSearch className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-brand font-black text-white tracking-tighter">CampusFinder</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Reuniting the campus community through technology and trust. Faster, safer, and entirely student-driven.
            </p>
            <div className="space-y-4">
              <div className="flex items-center text-sm text-muted-foreground hover:text-white transition-colors cursor-pointer">
                <MapPin className="h-5 w-5 mr-3 text-primary" />
                Student Union Center, East Wing
              </div>
              <div className="flex items-center text-sm text-muted-foreground hover:text-white transition-colors cursor-pointer">
                <Mail className="h-5 w-5 mr-3 text-primary" />
                support@campusfinder.edu
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-brand font-bold mb-8 text-white text-lg">Platform</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><Link href="/report-lost" className="hover:text-primary transition-colors">Report Lost Item</Link></li>
              <li><Link href="/report-found" className="hover:text-primary transition-colors">Report Found Item</Link></li>
              <li><Link href="/recent" className="hover:text-primary transition-colors">All Found Items</Link></li>
              <li><Link href="/map" className="hover:text-primary transition-colors">Campus Map</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-brand font-bold mb-8 text-white text-lg">Company</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><Link href="/guidelines" className="hover:text-primary transition-colors">Guidelines</Link></li>
              <li><Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Support</Link></li>
              <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-brand font-bold mb-8 text-white text-lg">Follow Us</h4>
            <div className="flex space-x-4">
              <Link href="#" className="h-12 w-12 flex items-center justify-center bg-white/5 rounded-2xl hover:bg-primary hover:text-white hover:-translate-y-1 transition-all">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="h-12 w-12 flex items-center justify-center bg-white/5 rounded-2xl hover:bg-primary hover:text-white hover:-translate-y-1 transition-all">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="h-12 w-12 flex items-center justify-center bg-white/5 rounded-2xl hover:bg-primary hover:text-white hover:-translate-y-1 transition-all">
                <Github className="h-5 w-5" />
              </Link>
            </div>
            <p className="mt-8 text-sm text-muted-foreground italic">
              Empowering student connections since 2024.
            </p>
          </div>
        </div>
        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} CampusFinder. Built with ❤️ for Students.</p>
          <div className="flex space-x-8">
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/security" className="hover:text-white transition-colors">Security</Link>
          </div>
        </div>
      </div>
      {/* Footer background glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10" />
    </footer>
  );
}
