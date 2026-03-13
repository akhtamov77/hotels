"use client"

import { ImageGallery } from "@/components/image-gallery"
import { BookingCalendar } from "@/components/booking-calendar"
import { AmenitiesList } from "@/components/amenities-list"
import { RoomCards } from "@/components/room-cards"
import { StarRating } from "@/components/star-rating"
import { Separator } from "@/components/ui/separator"
import type { Hotel } from "@/lib/hotels-data"

interface HotelDetailClientProps {
  hotel: Hotel
}

export function HotelDetailClient({ hotel }: HotelDetailClientProps) {
  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:gap-10">
      {/* Left column */}
      <div className="flex-1 min-w-0">
        <ImageGallery images={hotel.images} hotelName={hotel.name} />

        <div className="mt-8">
          <div className="flex items-center gap-4">
            <StarRating rating={hotel.rating} />
            <span className="text-sm text-muted-foreground">
              ({hotel.reviewCount} reviews)
            </span>
          </div>

          <Separator className="my-6" />

          <div>
            <h2 className="mb-3 font-serif text-xl font-semibold text-foreground">
              About this hotel
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              {hotel.description}
            </p>
          </div>

          <Separator className="my-6" />

          <RoomCards rooms={hotel.rooms} />

          <Separator className="my-6" />

          <AmenitiesList amenities={hotel.amenities} />
        </div>
      </div>

      {/* Right column - Booking */}
      <div className="w-full shrink-0 lg:sticky lg:top-24 lg:w-[380px] lg:self-start">
        <BookingCalendar
          rooms={hotel.rooms}
          bookedDates={hotel.bookedDates}
          pricePerNight={hotel.pricePerNight}
        />
      </div>
    </div>
  )
}
