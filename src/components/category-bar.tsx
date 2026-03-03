
"use client";

import React from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const categories = [
  { name: "Mobiles", img: "cat-mobile" },
  { name: "Fashion", img: "cat-fashion" },
  { name: "Electronics", img: "cat-electronics" },
  { name: "Home", img: "cat-home" },
  { name: "Appliances", img: "cat-appliances" },
  { name: "Travel", img: "cat-travel" },
  { name: "Beauty & Toys", img: "cat-home" },
  { name: "Two Wheelers", img: "cat-electronics" },
];

export function CategoryBar() {
  return (
    <div className="w-full bg-white border-b shadow-sm overflow-x-auto scrollbar-hide">
      <div className="container mx-auto flex justify-between items-center py-4 px-4 min-w-max md:min-w-0">
        {categories.map((cat, idx) => {
          const imgData = PlaceHolderImages.find(p => p.id === cat.img);
          return (
            <div 
              key={idx} 
              className="flex flex-col items-center group cursor-pointer space-y-2 px-4 transition-transform active:scale-95"
            >
              <div className="relative w-16 h-16 rounded-full overflow-hidden border border-transparent group-hover:border-secondary transition-colors">
                {imgData && (
                  <Image
                    src={imgData.imageUrl}
                    alt={cat.name}
                    width={64}
                    height={64}
                    className="object-cover"
                    data-ai-hint={imgData.imageHint}
                  />
                )}
              </div>
              <span className="text-sm font-medium group-hover:text-primary transition-colors">
                {cat.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
