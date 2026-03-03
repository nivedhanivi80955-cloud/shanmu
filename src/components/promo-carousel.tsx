
"use client";

import React from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function PromoCarousel() {
  const banners = PlaceHolderImages.filter(p => p.id.startsWith("banner-"));

  return (
    <section className="w-full mt-4 container mx-auto px-4 md:px-0">
      <Carousel 
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {banners.map((banner) => (
            <CarouselItem key={banner.id}>
              <div className="relative aspect-[4/1] w-full overflow-hidden rounded-lg md:rounded-none shadow-lg">
                <Image
                  src={banner.imageUrl}
                  alt={banner.description}
                  fill
                  className="object-cover"
                  priority
                  data-ai-hint={banner.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent flex items-center p-8 md:p-16">
                  <div className="text-white space-y-2 md:space-y-4 max-w-lg">
                    <h2 className="text-2xl md:text-5xl font-bold font-headline">{banner.description}</h2>
                    <p className="text-sm md:text-xl opacity-90 hidden sm:block">
                      Discover the latest trends and exclusive deals at CommerceHub.
                    </p>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4 bg-white/50 border-none hover:bg-white text-primary h-12 w-12" />
        <CarouselNext className="right-4 bg-white/50 border-none hover:bg-white text-primary h-12 w-12" />
      </Carousel>
    </section>
  );
}
