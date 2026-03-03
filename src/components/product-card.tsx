
"use client";

import React from "react";
import Image from "next/image";
import { Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  originalPrice: number;
  discount: number;
  imageUrl: string;
  imageHint: string;
}

export function ProductCard({ title, price, originalPrice, discount, imageUrl, imageHint }: ProductCardProps) {
  return (
    <Card className="group relative overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer bg-white">
      <button className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 text-muted-foreground hover:text-destructive transition-colors">
        <Heart className="h-5 w-5" />
      </button>
      
      <div className="relative aspect-square overflow-hidden bg-muted/20">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
          data-ai-hint={imageHint}
        />
      </div>
      
      <CardContent className="p-4 space-y-2">
        <h3 className="font-medium text-sm md:text-base line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        <div className="flex items-center space-x-2">
          <span className="text-lg font-bold">₹{price.toLocaleString()}</span>
          <span className="text-sm text-muted-foreground line-through">₹{originalPrice.toLocaleString()}</span>
          <span className="text-sm font-bold text-green-600">{discount}% off</span>
        </div>
        
        <div className="flex items-center space-x-1">
          <Badge variant="secondary" className="bg-green-600 text-white border-none rounded-sm px-1.5 py-0 text-xs">
            4.2 ★
          </Badge>
          <span className="text-xs text-muted-foreground">(2,345)</span>
        </div>
        
        <div className="pt-2">
          <p className="text-xs font-semibold text-secondary">Free Delivery</p>
        </div>
      </CardContent>
    </Card>
  );
}
