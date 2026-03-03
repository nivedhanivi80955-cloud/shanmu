
"use client";

import React from "react";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "./product-card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

interface ProductSectionProps {
  title: string;
  subtitle?: string;
  limit?: number;
}

export function ProductSection({ title, subtitle, limit = 6 }: ProductSectionProps) {
  const products = PlaceHolderImages.filter(p => p.id.startsWith("prod-")).slice(0, limit);

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6 bg-white p-4 rounded-t-lg border-b">
        <div>
          <h2 className="text-2xl font-bold font-headline">{title}</h2>
          {subtitle && <p className="text-muted-foreground text-sm">{subtitle}</p>}
        </div>
        <Button className="bg-primary text-white hover:bg-primary/90 rounded-sm">
          VIEW ALL
          <ChevronRight className="ml-1 h-4 w-4" />
        </Button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {products.map((prod, idx) => (
          <ProductCard
            key={prod.id}
            id={prod.id}
            title={prod.description}
            price={Math.floor(Math.random() * 50000) + 1000}
            originalPrice={Math.floor(Math.random() * 60000) + 51000}
            discount={Math.floor(Math.random() * 40) + 10}
            imageUrl={prod.imageUrl}
            imageHint={prod.imageHint}
          />
        ))}
      </div>
    </section>
  );
}
