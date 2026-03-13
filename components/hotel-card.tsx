"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight, MapPin, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { StarRating } from "@/components/star-rating"
import type { Hotel } from "@/lib/hotels-data"
import { cn } from "@/lib/utils"

interface HotelCardProps {
  hotel: Hotel
}

export function HotelCard({ hotel }: HotelCardProps) {
  const [currentImage, setCurrentImage] = useState(0)

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setCurrentImage((prev) => (prev + 1) % hotel.images.length)
  }

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setCurrentImage((prev) => (prev - 1 + hotel.images.length) % hotel.images.length)
  }

  return (
    <Link href={`/hotel/${hotel.id}`}>
      <Card className="group overflow-hidden border-border bg-card transition-all duration-300 hover:shadow-lg">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={hotel.images[currentImage]}
            alt={`${hotel.name} - Image ${currentImage + 1}`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            crossOrigin="anonymous"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />

          {hotel.images.length > 1 && (
            <>
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-2 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-card/80 text-foreground opacity-0 backdrop-blur-sm transition-opacity hover:bg-card group-hover:opacity-100"
                onClick={prevImage}
                aria-label="Previous image"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-card/80 text-foreground opacity-0 backdrop-blur-sm transition-opacity hover:bg-card group-hover:opacity-100"
                onClick={nextImage}
                aria-label="Next image"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </>
          )}

          {/* Dots */}
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
            {hotel.images.map((_, i) => (
              <span
                key={i}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  i === currentImage ? "w-4 bg-card" : "w-1.5 bg-card/60"
                )}
              />
            ))}
          </div>

          <Badge className="absolute right-3 top-3 bg-card/90 text-foreground backdrop-blur-sm hover:bg-card/90">
            ${hotel.pricePerNight}/night
          </Badge>
        </div>

        <CardContent className="p-4">
          <div className="mb-2 flex items-start justify-between gap-2">
            <h3 className="font-serif text-lg font-semibold leading-tight text-card-foreground">
              {hotel.name}
            </h3>
            <StarRating rating={hotel.rating} className="shrink-0" />
          </div>

          <div className="mb-3 flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            {hotel.location}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {hotel.rooms.slice(0, 2).map((room) => (
              <Badge key={room.name} variant="secondary" className="text-xs font-normal">
                <Users className="mr-1 h-3 w-3" />
                {room.name}
              </Badge>
            ))}
            {hotel.rooms.length > 2 && (
              <Badge variant="secondary" className="text-xs font-normal">
                +{hotel.rooms.length - 2} more
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
