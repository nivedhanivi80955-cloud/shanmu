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
  Scale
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
            <h1 className="text-4xl md:text-6xl font-brand font-black mb-4 text-slate-900">
              Guidelines & Procedures
            </h1>
            <p className="text-slate-500 text-lg max-w-2xl font-brand">
              Everything you need to know about using CampusFinder safely and effectively.
            </p>
          </div>

          <div className="grid gap-8 mb-16">
            <section className="space-y-6">
              <div className="flex items-center space-x-3 text-primary">
                <FileSearch className="h-6 w-6" />
                <h2 className="text-2xl font-brand font-bold">Reporting Procedures</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-white border-slate-200 rounded-[2rem] shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center text-rose-500">
                      <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center mr-3">
                        <AlertCircle className="h-5 w-5" />
                      </div>
                      Reporting Lost Items
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 text-slate-600 font-brand">
                    <p className="text-sm">Follow these steps to increase your chances of recovery:</p>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <CheckCircle2 className="h-4 w-4 text-rose-400 mt-1 mr-2 shrink-0" />
                        <span>Provide a specific name (e.g., "Blue Hydro Flask" instead of "Bottle").</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-4 w-4 text-rose-400 mt-1 mr-2 shrink-0" />
                        <span>Detail the last known location clearly.</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-4 w-4 text-rose-400 mt-1 mr-2 shrink-0" />
                        <span>Include unique identifiers like stickers, scratches, or charms.</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-white border-slate-200 rounded-[2rem] shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center text-teal-600">
                      <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center mr-3">
                        <Handshake className="h-5 w-5" />
                      </div>
                      Reporting Found Items
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 text-slate-600 font-brand">
                    <p className="text-sm">Help the owner while staying secure:</p>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <CheckCircle2 className="h-4 w-4 text-teal-400 mt-1 mr-2 shrink-0" />
                        <span>Be brief with descriptions to prevent false claims.</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-4 w-4 text-teal-400 mt-1 mr-2 shrink-0" />
                        <span>Drop off high-value items (laptops, phones) at Campus Security.</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle2 className="h-4 w-4 text-teal-400 mt-1 mr-2 shrink-0" />
                        <span>Never share your private address; use university public areas only.</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </section>

            <section className="space-y-6 pt-8">
              <div className="flex items-center space-x-3 text-primary">
                <ShieldCheck className="h-6 w-6" />
                <h2 className="text-2xl font-brand font-bold">Safety & Verification</h2>
              </div>
              
              <Card className="bg-white border-slate-200 rounded-[2rem] shadow-sm overflow-hidden">
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="space-y-3">
                      <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Handshake className="h-6 w-6" />
                      </div>
                      <h4 className="font-bold text-slate-900">Public Meetups</h4>
                      <p className="text-sm text-slate-500">Always meet in broad daylight at the Student Union or Library.</p>
                    </div>
                    <div className="space-y-3">
                      <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <ShieldCheck className="h-6 w-6" />
                      </div>
                      <h4 className="font-bold text-slate-900">Verify Ownership</h4>
                      <p className="text-sm text-slate-500">Ask the claimant to describe a detail not mentioned in your report.</p>
                    </div>
                    <div className="space-y-3">
                      <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Handshake className="h-6 w-6" />
                      </div>
                      <h4 className="font-bold text-slate-900">Moderation</h4>
                      <p className="text-sm text-slate-500">Suspicious activity is monitored and reported to campus authorities.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            <section className="space-y-6 pt-8">
              <div className="flex items-center space-x-3 text-primary">
                <Scale className="h-6 w-6" />
                <h2 className="text-2xl font-brand font-bold">Terms & Conditions</h2>
              </div>
              
              <Accordion type="single" collapsible className="w-full space-y-4">
                <AccordionItem value="item-1" className="bg-white border border-slate-200 rounded-2xl px-6">
                  <AccordionTrigger className="text-lg font-bold font-brand hover:no-underline py-6">
                    Accuracy of Reports
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-500 pb-6 leading-relaxed">
                    By submitting a report, you agree that the information provided is accurate to the best of your knowledge. Intentional misrepresentation of items or locations is strictly prohibited and may result in a ban from the platform.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2" className="bg-white border border-slate-200 rounded-2xl px-6">
                  <AccordionTrigger className="text-lg font-bold font-brand hover:no-underline py-6">
                    Privacy and Contact Info
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-500 pb-6 leading-relaxed">
                    Your contact information is shared only for the purpose of item recovery. We recommend using your official university email. CampusFinder is not responsible for any communications that occur outside of the platform.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-3" className="bg-white border border-slate-200 rounded-2xl px-6">
                  <AccordionTrigger className="text-lg font-bold font-brand hover:no-underline py-6">
                    Liability Disclaimer
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-500 pb-6 leading-relaxed">
                    CampusFinder acts solely as a connecting platform. We are not responsible for lost, stolen, or damaged property, nor for the actions of users during handovers. We strongly encourage utilizing campus security for high-value exchanges.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-4" className="bg-white border border-slate-200 rounded-2xl px-6">
                  <AccordionTrigger className="text-lg font-bold font-brand hover:no-underline py-6">
                    Community Code of Conduct
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-500 pb-6 leading-relaxed">
                    Users must treat each other with respect. Harassment, spamming, or fraudulent claims will lead to immediate account suspension and notification to the university administration.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </section>
          </div>

          <div className="bg-indigo-600 rounded-[2.5rem] p-12 text-center text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-3xl font-brand font-black mb-4">Still have questions?</h3>
              <p className="text-indigo-100 mb-8 max-w-xl mx-auto">Our student moderator team is available to help with complex recovery situations.</p>
              <Link href="/contact">
                <button className="bg-white text-indigo-600 px-10 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-colors shadow-lg">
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
