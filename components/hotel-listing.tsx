"use client"

import { useState, useMemo } from "react"
import { HotelCard } from "@/components/hotel-card"
import { SearchFilters, type Filters } from "@/components/search-filters"
import { HeroSection } from "@/components/hero-section"
import { hotels, priceRange } from "@/lib/hotels-data"

export function HotelListing() {
  const [filters, setFilters] = useState<Filters>({
    search: "",
    city: "all",
    minPrice: priceRange.min,
    maxPrice: priceRange.max,
    minRating: 0,
  })

  const filteredHotels = useMemo(() => {
    return hotels.filter((hotel) => {
      const matchesSearch =
        !filters.search ||
        hotel.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        hotel.city.toLowerCase().includes(filters.search.toLowerCase()) ||
        hotel.location.toLowerCase().includes(filters.search.toLowerCase())

      const matchesCity =
        filters.city === "all" || hotel.city === filters.city

      const matchesPrice =
        hotel.pricePerNight >= filters.minPrice &&
        hotel.pricePerNight <= filters.maxPrice

      const matchesRating = hotel.rating >= filters.minRating

      return matchesSearch && matchesCity && matchesPrice && matchesRating
    })
  }, [filters])

  return (
    <>
      <HeroSection
        onSearch={(query) => setFilters((prev) => ({ ...prev, search: query }))}
      />

      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <SearchFilters filters={filters} onFiltersChange={setFilters} />

        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {filteredHotels.length} {filteredHotels.length === 1 ? "hotel" : "hotels"} found
          </p>
        </div>

        {filteredHotels.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>
        ) : (
          <div className="mt-16 text-center">
            <p className="text-lg font-medium text-foreground">No hotels found</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Try adjusting your search or filters to see more results.
            </p>
          </div>
        )}
      </section>
    </>
  )
}
