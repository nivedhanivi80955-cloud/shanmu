
"use client";

import React from "react";
import Link from "next/link";
import { Facebook, Twitter, Youtube, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-primary text-white py-12 mt-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-8 text-sm mb-12">
          <div className="space-y-4">
            <h4 className="text-muted-foreground font-semibold uppercase tracking-wider">About</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="hover:underline">Contact Us</Link></li>
              <li><Link href="#" className="hover:underline">About Us</Link></li>
              <li><Link href="#" className="hover:underline">Careers</Link></li>
              <li><Link href="#" className="hover:underline">CommerceHub Stories</Link></li>
              <li><Link href="#" className="hover:underline">Corporate Information</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-muted-foreground font-semibold uppercase tracking-wider">Help</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="hover:underline">Payments</Link></li>
              <li><Link href="#" className="hover:underline">Shipping</Link></li>
              <li><Link href="#" className="hover:underline">Cancellation & Returns</Link></li>
              <li><Link href="#" className="hover:underline">FAQ</Link></li>
              <li><Link href="#" className="hover:underline">Report Infringement</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-muted-foreground font-semibold uppercase tracking-wider">Policy</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="hover:underline">Return Policy</Link></li>
              <li><Link href="#" className="hover:underline">Terms of Use</Link></li>
              <li><Link href="#" className="hover:underline">Security</Link></li>
              <li><Link href="#" className="hover:underline">Privacy</Link></li>
              <li><Link href="#" className="hover:underline">Sitemap</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-muted-foreground font-semibold uppercase tracking-wider">Social</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="hover:underline">Facebook</Link></li>
              <li><Link href="#" className="hover:underline">Twitter</Link></li>
              <li><Link href="#" className="hover:underline">YouTube</Link></li>
            </ul>
          </div>
          <div className="lg:col-span-2 xl:col-span-2 space-y-4 border-t lg:border-t-0 lg:border-l lg:pl-8 pt-8 lg:pt-0">
            <h4 className="text-muted-foreground font-semibold uppercase tracking-wider">Mail Us:</h4>
            <p className="text-xs leading-relaxed opacity-80">
              CommerceHub Internet Private Limited,<br />
              Buildings Alyssa, Begonia &<br />
              Clove Embassy Tech Village,<br />
              Outer Ring Road, Devarabeesanahalli Village,<br />
              Bengaluru, 560103,<br />
              Karnataka, India
            </p>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs">
          <div className="flex items-center space-x-8">
            <span className="flex items-center hover:text-accent cursor-pointer">Become a Seller</span>
            <span className="flex items-center hover:text-accent cursor-pointer">Advertise</span>
            <span className="flex items-center hover:text-accent cursor-pointer">Gift Cards</span>
            <span className="flex items-center hover:text-accent cursor-pointer">Help Center</span>
          </div>
          <p>© 2024 CommerceHub.com</p>
          <div className="flex items-center space-x-4">
            <Facebook className="h-5 w-5 opacity-60 hover:opacity-100 cursor-pointer" />
            <Twitter className="h-5 w-5 opacity-60 hover:opacity-100 cursor-pointer" />
            <Youtube className="h-5 w-5 opacity-60 hover:opacity-100 cursor-pointer" />
            <Instagram className="h-5 w-5 opacity-60 hover:opacity-100 cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
