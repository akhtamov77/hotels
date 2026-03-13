"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { MapPin, Star, X } from "lucide-react"
import { hotels, type Hotel } from "@/lib/hotels-data"
import { Button } from "@/components/ui/button"

interface MarkerInfo {
  hotel: Hotel
  x: number
  y: number
}

// Simple Mercator projection for the embedded map
function latLngToXY(
  lat: number,
  lng: number,
  bounds: { minLat: number; maxLat: number; minLng: number; maxLng: number },
  width: number,
  height: number,
  padding: number = 60
) {
  const effectiveWidth = width - padding * 2
  const effectiveHeight = height - padding * 2

  const x =
    padding +
    ((lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * effectiveWidth
  const y =
    padding +
    ((bounds.maxLat - lat) / (bounds.maxLat - bounds.minLat)) * effectiveHeight

  return { x, y }
}

export function MapSection() {
  const [selected, setSelected] = useState<MarkerInfo | null>(null)
  const [dimensions, setDimensions] = useState({ width: 1000, height: 500 })
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        setDimensions({
          width: rect.width,
          height: Math.max(400, Math.min(600, rect.width * 0.5)),
        })
      }
    }
    updateDimensions()
    window.addEventListener("resize", updateDimensions)
    return () => window.removeEventListener("resize", updateDimensions)
  }, [])

  const lats = hotels.map((h) => h.coordinates.lat)
  const lngs = hotels.map((h) => h.coordinates.lng)
  const boundsSpan = 15
  const bounds = {
    minLat: Math.min(...lats) - boundsSpan,
    maxLat: Math.max(...lats) + boundsSpan,
    minLng: Math.min(...lngs) - boundsSpan,
    maxLng: Math.max(...lngs) + boundsSpan,
  }

  const markers = hotels.map((hotel) => {
    const { x, y } = latLngToXY(
      hotel.coordinates.lat,
      hotel.coordinates.lng,
      bounds,
      dimensions.width,
      dimensions.height
    )
    return { hotel, x, y }
  })

  return (
    <section id="map" className="border-t border-border bg-secondary/50 py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground">
            Explore on the Map
          </h2>
          <p className="mt-2 text-muted-foreground">
            Click on any marker to see hotel details
          </p>
        </div>

        <div
          ref={containerRef}
          className="relative overflow-hidden rounded-xl border border-border bg-card shadow-sm"
        >
          <svg
            width={dimensions.width}
            height={dimensions.height}
            viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
            className="block"
          >
            {/* Background with subtle grid */}
            <rect
              width={dimensions.width}
              height={dimensions.height}
              fill="hsl(var(--secondary))"
            />
            {/* Grid lines */}
            {Array.from({ length: 20 }).map((_, i) => (
              <line
                key={`v-${i}`}
                x1={(dimensions.width / 20) * i}
                y1={0}
                x2={(dimensions.width / 20) * i}
                y2={dimensions.height}
                stroke="hsl(var(--border))"
                strokeWidth={0.5}
              />
            ))}
            {Array.from({ length: 10 }).map((_, i) => (
              <line
                key={`h-${i}`}
                x1={0}
                y1={(dimensions.height / 10) * i}
                x2={dimensions.width}
                y2={(dimensions.height / 10) * i}
                stroke="hsl(var(--border))"
                strokeWidth={0.5}
              />
            ))}

            {/* Connection lines to selected */}
            {selected &&
              markers
                .filter((m) => m.hotel.id !== selected.hotel.id)
                .map((m) => (
                  <line
                    key={`line-${m.hotel.id}`}
                    x1={selected.x}
                    y1={selected.y}
                    x2={m.x}
                    y2={m.y}
                    stroke="hsl(var(--border))"
                    strokeWidth={1}
                    strokeDasharray="4,4"
                    opacity={0.4}
                  />
                ))}

            {/* Markers */}
            {markers.map(({ hotel, x, y }) => {
              const isSelected = selected?.hotel.id === hotel.id
              return (
                <g
                  key={hotel.id}
                  onClick={() =>
                    setSelected(isSelected ? null : { hotel, x, y })
                  }
                  className="cursor-pointer"
                >
                  {/* Pulse ring for selected */}
                  {isSelected && (
                    <circle
                      cx={x}
                      cy={y}
                      r={20}
                      fill="hsl(var(--primary))"
                      opacity={0.15}
                    >
                      <animate
                        attributeName="r"
                        from="14"
                        to="26"
                        dur="1.5s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        from="0.25"
                        to="0"
                        dur="1.5s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                  {/* Shadow */}
                  <circle
                    cx={x}
                    cy={y + 2}
                    r={isSelected ? 12 : 8}
                    fill="hsl(var(--foreground))"
                    opacity={0.15}
                  />
                  {/* Main dot */}
                  <circle
                    cx={x}
                    cy={y}
                    r={isSelected ? 10 : 7}
                    fill={
                      isSelected
                        ? "hsl(var(--primary))"
                        : "hsl(var(--primary))"
                    }
                    stroke="hsl(var(--card))"
                    strokeWidth={2.5}
                    className="transition-all duration-200"
                  />
                  {/* Inner dot */}
                  <circle
                    cx={x}
                    cy={y}
                    r={isSelected ? 4 : 3}
                    fill="hsl(var(--primary-foreground))"
                  />
                  {/* Label */}
                  <text
                    x={x}
                    y={y - (isSelected ? 16 : 13)}
                    textAnchor="middle"
                    fill="hsl(var(--foreground))"
                    fontSize={isSelected ? 12 : 10}
                    fontWeight={isSelected ? 700 : 500}
                    className="pointer-events-none select-none"
                  >
                    {hotel.city}
                  </text>
                </g>
              )
            })}
          </svg>

          {/* Info card popup */}
          {selected && (
            <div
              className="absolute z-10 w-72 overflow-hidden rounded-lg border border-border bg-card shadow-lg"
              style={{
                left: Math.min(
                  selected.x + 16,
                  dimensions.width - 300
                ),
                top: Math.max(selected.y - 60, 10),
              }}
            >
              <div className="relative">
                <img
                  src={selected.hotel.images[0]}
                  alt={selected.hotel.name}
                  className="h-32 w-full object-cover"
                  crossOrigin="anonymous"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1 h-7 w-7 rounded-full bg-card/80 text-foreground backdrop-blur-sm hover:bg-card"
                  onClick={() => setSelected(null)}
                  aria-label="Close info card"
                >
                  <X className="h-3.5 w-3.5" />
                </Button>
              </div>
              <div className="p-3">
                <h3 className="font-serif font-semibold text-card-foreground">
                  {selected.hotel.name}
                </h3>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  {selected.hotel.location}
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-sm font-medium text-card-foreground">
                      {selected.hotel.rating}
                    </span>
                  </div>
                  <span className="text-sm font-bold text-primary">
                    ${selected.hotel.pricePerNight}/night
                  </span>
                </div>
                <Link href={`/hotel/${selected.hotel.id}`}>
                  <Button size="sm" className="mt-3 w-full text-xs">
                    View Details
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded-full bg-primary" />
            Hotel location
          </div>
          <span>Click markers for details</span>
        </div>
      </div>
    </section>
  )
}
