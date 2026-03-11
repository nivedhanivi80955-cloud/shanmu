"use client";

import React from "react";
import Link from "next/link";
import { Facebook, Twitter, Instagram, Github, PackageSearch, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-white border-t py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
                <PackageSearch className="h-5 w-5" />
              </div>
              <h3 className="text-2xl font-black text-primary tracking-tighter">CampusFinder</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Reuniting the campus community with lost belongings. Fast, secure, and community-driven.
            </p>
            <div className="space-y-3">
              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mr-2 text-primary" />
                Main Campus Student Union
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Mail className="h-4 w-4 mr-2 text-primary" />
                support@campusfinder.edu
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-foreground">Services</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/report-lost" className="hover:text-primary transition-colors">Report Lost Item</Link></li>
              <li><Link href="/report-found" className="hover:text-primary transition-colors">Report Found Item</Link></li>
              <li><Link href="/recent" className="hover:text-primary transition-colors">Recent Finds</Link></li>
              <li><Link href="/map" className="hover:text-primary transition-colors">Interactive Map</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-foreground">Community</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/guidelines" className="hover:text-primary transition-colors">Safety Guidelines</Link></li>
              <li><Link href="/faq" className="hover:text-primary transition-colors">How it Works</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Student Support</Link></li>
              <li><Link href="/policy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-foreground">Connect</h4>
            <div className="flex space-x-3">
              <Link href="#" className="p-2.5 bg-muted rounded-xl hover:bg-primary hover:text-white transition-all">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2.5 bg-muted rounded-xl hover:bg-primary hover:text-white transition-all">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2.5 bg-muted rounded-xl hover:bg-primary hover:text-white transition-all">
                <Github className="h-5 w-5" />
              </Link>
            </div>
            <p className="mt-6 text-xs text-muted-foreground">
              Built by students for students.
            </p>
          </div>
        </div>
        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} CampusFinder. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="/terms" className="hover:text-primary">Terms</Link>
            <Link href="/privacy" className="hover:text-primary">Privacy</Link>
            <Link href="/cookies" className="hover:text-primary">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
