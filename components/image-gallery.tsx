"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ImageGalleryProps {
  images: string[]
  hotelName: string
}

export function ImageGallery({ images, hotelName }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  const goTo = (index: number) => {
    setActiveIndex((index + images.length) % images.length)
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Main image */}
      <div className="relative aspect-[16/9] overflow-hidden rounded-xl lg:aspect-[2/1]">
        <img
          src={images[activeIndex]}
          alt={`${hotelName} - Photo ${activeIndex + 1}`}
          className="h-full w-full object-cover"
          crossOrigin="anonymous"
        />
        <Button
          variant="ghost"
          size="icon"
          className="absolute left-3 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-card/80 text-foreground backdrop-blur-sm hover:bg-card"
          onClick={() => goTo(activeIndex - 1)}
          aria-label="Previous image"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-3 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-card/80 text-foreground backdrop-blur-sm hover:bg-card"
          onClick={() => goTo(activeIndex + 1)}
          aria-label="Next image"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>

        <div className="absolute bottom-3 right-3 rounded-md bg-foreground/70 px-2.5 py-1 text-xs font-medium text-background backdrop-blur-sm">
          {activeIndex + 1} / {images.length}
        </div>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={cn(
              "relative h-16 w-24 shrink-0 overflow-hidden rounded-lg transition-all lg:h-20 lg:w-28",
              i === activeIndex
                ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
                : "opacity-60 hover:opacity-100"
            )}
            aria-label={`View image ${i + 1}`}
          >
            <img
              src={img}
              alt={`${hotelName} thumbnail ${i + 1}`}
              className="h-full w-full object-cover"
              crossOrigin="anonymous"
            />
          </button>
        ))}
      </div>
    </div>
  )
}
