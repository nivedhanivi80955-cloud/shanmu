"use client";

import React from "react";
import Link from "next/link";
import { Twitter, Instagram, Github, PackageSearch, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-white border-t border-slate-200 py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="bg-primary text-primary-foreground p-2 rounded-xl">
                <PackageSearch className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-brand font-black text-slate-900 tracking-tight">CampusFinder</h3>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              The ultimate platform for reuniting students with their lost belongings. Fast, safe, and university-focused.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="p-2 bg-slate-50 text-slate-400 rounded-lg hover:bg-primary hover:text-white transition-all">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2 bg-slate-50 text-slate-400 rounded-lg hover:bg-primary hover:text-white transition-all">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2 bg-slate-50 text-slate-400 rounded-lg hover:bg-primary hover:text-white transition-all">
                <Github className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-brand font-bold mb-6 text-slate-900">Discover</h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><Link href="/recent" className="hover:text-primary transition-colors">All Found Items</Link></li>
              <li><Link href="/recent?tab=lost" className="hover:text-primary transition-colors">Reported Lost</Link></li>
              <li><Link href="/guidelines" className="hover:text-primary transition-colors">How it Works</Link></li>
              <li><Link href="/dashboard" className="hover:text-primary transition-colors">Student Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-brand font-bold mb-6 text-slate-900">Resources</h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><Link href="/guidelines" className="hover:text-primary transition-colors">Safety Rules</Link></li>
              <li><Link href="/guidelines#terms" className="hover:text-primary transition-colors">Terms of Use</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Help Center</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Moderators</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-brand font-bold mb-6 text-slate-900">Campus Presence</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 text-primary shrink-0" />
                <span>Student Union, Office 402, East Wing</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-3 text-primary shrink-0" />
                <span>campus-finder@univ.edu</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} CampusFinder. A student-led recovery initiative.</p>
          <div className="flex space-x-6">
            <Link href="/guidelines" className="hover:text-slate-600 transition-colors">Privacy</Link>
            <Link href="/guidelines" className="hover:text-slate-600 transition-colors">Conduct</Link>
            <Link href="/contact" className="hover:text-slate-600 transition-colors">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}