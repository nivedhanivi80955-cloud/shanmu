"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { 
  ArrowLeft, 
  ShieldCheck, 
  FileSearch, 
  Handshake, 
  AlertCircle,
  CheckCircle2,
  Info,
  Scale,
  ClipboardList,
  MapPin
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";

export default function GuidelinesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      
      <main className="flex-1 pt-32 pb-20 relative">
        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <div className="mb-12">
            <Link href="/" className="inline-flex items-center text-slate-500 hover:text-primary mb-6 transition-colors group">
              <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
            <h1 className="text-4xl md:text-6xl font-brand font-black mb-4 text-slate-900 tracking-tight">
              Guidelines & Procedures
            </h1>
            <p className="text-slate-500 text-lg max-w-2xl font-brand">
              Everything you need to know about using CampusFinder safely and effectively.
            </p>
          </div>

          <div className="grid gap-12 mb-16">
            {/* Reporting Procedures Section */}
            <section className="space-y-6">
              <div className="flex items-center space-x-3 text-primary">
                <ClipboardList className="h-6 w-6" />
                <h2 className="text-2xl font-brand font-bold text-slate-900">Official Reporting Procedures</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Lost Items Procedure */}
                <Card className="bg-white border-slate-200 rounded-[2.5rem] shadow-sm overflow-hidden">
                  <div className="h-2 bg-rose-500 w-full" />
                  <CardHeader className="p-8 pb-4">
                    <CardTitle className="flex items-center text-rose-600 text-xl">
                      <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center mr-3 shrink-0">
                        <AlertCircle className="h-5 w-5" />
                      </div>
                      Procedure for Lost Items
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 pt-0 space-y-4 text-slate-600 font-brand">
                    <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">Step-by-Step</p>
                    <ol className="space-y-4">
                      <li className="flex items-start">
                        <span className="bg-rose-100 text-rose-600 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mr-3 shrink-0 mt-0.5">1</span>
                        <span>Submit a <strong>Report Lost Item</strong> form with specific details (brand, color, unique marks).</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-rose-100 text-rose-600 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mr-3 shrink-0 mt-0.5">2</span>
                        <span>Monitor the <strong>All Found Items</strong> feed daily for matches to your report.</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-rose-100 text-rose-600 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mr-3 shrink-0 mt-0.5">3</span>
                        <span>If a match is found, contact the reporter via the provided university info.</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-rose-100 text-rose-600 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mr-3 shrink-0 mt-0.5">4</span>
                        <span>Be prepared to describe a detail not listed in the public description to prove ownership.</span>
                      </li>
                    </ol>
                  </CardContent>
                </Card>

                {/* Found Items Procedure */}
                <Card className="bg-white border-slate-200 rounded-[2.5rem] shadow-sm overflow-hidden">
                  <div className="h-2 bg-teal-500 w-full" />
                  <CardHeader className="p-8 pb-4">
                    <CardTitle className="flex items-center text-teal-600 text-xl">
                      <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center mr-3 shrink-0">
                        <Handshake className="h-5 w-5" />
                      </div>
                      Procedure for Found Items
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 pt-0 space-y-4 text-slate-600 font-brand">
                    <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">Step-by-Step</p>
                    <ol className="space-y-4">
                      <li className="flex items-start">
                        <span className="bg-teal-100 text-teal-600 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mr-3 shrink-0 mt-0.5">1</span>
                        <span>Submit a <strong>Report Found Item</strong> form. Keep descriptions vague enough to prevent false claims.</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-teal-100 text-teal-600 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mr-3 shrink-0 mt-0.5">2</span>
                        <span>Keep high-value items (wallets, tech) safe. We recommend dropping them at Campus Security.</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-teal-100 text-teal-600 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mr-3 shrink-0 mt-0.5">3</span>
                        <span>When contacted by a potential owner, ask clarifying questions about the item's contents or marks.</span>
                      </li>
                      <li className="flex items-start">
                        <span className="bg-teal-100 text-teal-600 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mr-3 shrink-0 mt-0.5">4</span>
                        <span>Arrange a meeting in a public, well-lit campus area during daylight hours.</span>
                      </li>
                    </ol>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Safety & Verification */}
            <section className="space-y-6 pt-8">
              <div className="flex items-center space-x-3 text-primary">
                <ShieldCheck className="h-6 w-6" />
                <h2 className="text-2xl font-brand font-bold text-slate-900">Safety & Verification Protocols</h2>
              </div>
              
              <Card className="bg-white border-slate-200 rounded-[2rem] shadow-sm overflow-hidden">
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="space-y-3">
                      <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <MapPin className="h-6 w-6" />
                      </div>
                      <h4 className="font-bold text-slate-900">Public Locations</h4>
                      <p className="text-sm text-slate-500 leading-relaxed">Always meet at the Student Union, Library, or a busy campus cafe.</p>
                    </div>
                    <div className="space-y-3">
                      <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <ShieldCheck className="h-6 w-6" />
                      </div>
                      <h4 className="font-bold text-slate-900">Verification</h4>
                      <p className="text-sm text-slate-500 leading-relaxed">Ask the owner to unlock the device or identify a hidden detail.</p>
                    </div>
                    <div className="space-y-3">
                      <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Handshake className="h-6 w-6" />
                      </div>
                      <h4 className="font-bold text-slate-900">Moderation</h4>
                      <p className="text-sm text-slate-500 leading-relaxed">Fraudulent activity is reported directly to University Administration.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Terms & Conditions Section */}
            <section className="space-y-6 pt-8">
              <div className="flex items-center space-x-3 text-primary">
                <Scale className="h-6 w-6" />
                <h2 className="text-2xl font-brand font-bold text-slate-900">Community Terms & Conditions</h2>
              </div>
              
              <Accordion type="single" collapsible className="w-full space-y-4">
                <AccordionItem value="accuracy" className="bg-white border border-slate-200 rounded-2xl px-6">
                  <AccordionTrigger className="text-lg font-bold font-brand hover:no-underline py-6">
                    Accuracy of Reports
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-500 pb-6 leading-relaxed">
                    By submitting a report, you warrant that the information provided is truthful and accurate. Misrepresenting items or providing false discovery locations is a violation of our code of conduct and may result in platform suspension.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="privacy" className="bg-white border border-slate-200 rounded-2xl px-6">
                  <AccordionTrigger className="text-lg font-bold font-brand hover:no-underline py-6">
                    Privacy and Contact Data
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-500 pb-6 leading-relaxed">
                    Your contact information is only visible to those who need to coordinate an item recovery. We recommend using your university-issued email. CampusFinder does not sell or share user data with external third parties.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="liability" className="bg-white border border-slate-200 rounded-2xl px-6">
                  <AccordionTrigger className="text-lg font-bold font-brand hover:no-underline py-6">
                    Liability and Responsibility
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-500 pb-6 leading-relaxed">
                    CampusFinder is a peer-to-peer connection platform. We are not responsible for the safe return, condition, or loss of items. Users assume all risk associated with meeting others for item handovers.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="conduct" className="bg-white border border-slate-200 rounded-2xl px-6">
                  <AccordionTrigger className="text-lg font-bold font-brand hover:no-underline py-6">
                    Prohibited Conduct
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-500 pb-6 leading-relaxed">
                    Harassment, spam, or attempts to "ransom" items for reward are strictly forbidden. Any user found soliciting money for the return of found property will be permanently banned and reported.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </section>
          </div>

          <div className="bg-indigo-600 rounded-[2.5rem] p-12 text-center text-white relative overflow-hidden shadow-xl shadow-indigo-200">
            <div className="relative z-10">
              <h3 className="text-3xl font-brand font-black mb-4">Questions about a claim?</h3>
              <p className="text-indigo-100 mb-8 max-w-xl mx-auto text-lg">Our student moderator team is available to assist with complex or sensitive recovery situations.</p>
              <Link href="/contact">
                <button className="bg-white text-indigo-600 px-10 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-colors shadow-lg active:translate-y-1">
                  Contact Support
                </button>
              </Link>
            </div>
            {/* Decorative blob */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32" />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
