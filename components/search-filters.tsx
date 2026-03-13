"use client"

import { Search, SlidersHorizontal, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { allCities, priceRange } from "@/lib/hotels-data"

export interface Filters {
  search: string
  city: string
  minPrice: number
  maxPrice: number
  minRating: number
}

interface SearchFiltersProps {
  filters: Filters
  onFiltersChange: (filters: Filters) => void
}

function FilterContent({
  filters,
  onFiltersChange,
}: SearchFiltersProps) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">
          Destination
        </label>
        <Select
          value={filters.city}
          onValueChange={(value) =>
            onFiltersChange({ ...filters, city: value })
          }
        >
          <SelectTrigger className="bg-card text-foreground">
            <SelectValue placeholder="All destinations" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All destinations</SelectItem>
            {allCities.map((city) => (
              <SelectItem key={city} value={city}>
                {city}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">
          Price range: ${filters.minPrice} - ${filters.maxPrice}
        </label>
        <Slider
          min={priceRange.min}
          max={priceRange.max}
          step={10}
          value={[filters.minPrice, filters.maxPrice]}
          onValueChange={([min, max]) =>
            onFiltersChange({ ...filters, minPrice: min, maxPrice: max })
          }
          className="py-4"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>${priceRange.min}</span>
          <span>${priceRange.max}</span>
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">
          Minimum rating
        </label>
        <div className="flex flex-wrap gap-2">
          {[0, 3, 3.5, 4, 4.5].map((rating) => (
            <Button
              key={rating}
              variant={filters.minRating === rating ? "default" : "outline"}
              size="sm"
              onClick={() =>
                onFiltersChange({ ...filters, minRating: rating })
              }
              className="text-xs"
            >
              {rating === 0 ? "Any" : `${rating}+`}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}

export function SearchFilters({ filters, onFiltersChange }: SearchFiltersProps) {
  const activeFilterCount = [
    filters.city !== "all",
    filters.minPrice !== priceRange.min || filters.maxPrice !== priceRange.max,
    filters.minRating > 0,
  ].filter(Boolean).length

  const resetFilters = () => {
    onFiltersChange({
      search: filters.search,
      city: "all",
      minPrice: priceRange.min,
      maxPrice: priceRange.max,
      minRating: 0,
    })
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search hotels or cities..."
            value={filters.search}
            onChange={(e) =>
              onFiltersChange({ ...filters, search: e.target.value })
            }
            className="bg-card pl-10 text-foreground"
          />
        </div>

        {/* Desktop filters */}
        <div className="hidden items-center gap-3 lg:flex">
          <Select
            value={filters.city}
            onValueChange={(value) =>
              onFiltersChange({ ...filters, city: value })
            }
          >
            <SelectTrigger className="w-[180px] bg-card text-foreground">
              <SelectValue placeholder="All destinations" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All destinations</SelectItem>
              {allCities.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="flex items-center gap-2">
            {[0, 3.5, 4, 4.5].map((rating) => (
              <Button
                key={rating}
                variant={filters.minRating === rating ? "default" : "outline"}
                size="sm"
                onClick={() =>
                  onFiltersChange({ ...filters, minRating: rating })
                }
                className="text-xs"
              >
                {rating === 0 ? "Any rating" : `${rating}+ stars`}
              </Button>
            ))}
          </div>
        </div>

        {/* Mobile filter button */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open filters">
              <SlidersHorizontal className="h-4 w-4" />
              {activeFilterCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                  {activeFilterCount}
                </span>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <FilterContent filters={filters} onFiltersChange={onFiltersChange} />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Active filter badges */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {filters.city !== "all" && (
            <Badge variant="secondary" className="gap-1">
              {filters.city}
              <button
                onClick={() => onFiltersChange({ ...filters, city: "all" })}
                aria-label={`Remove ${filters.city} filter`}
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {(filters.minPrice !== priceRange.min || filters.maxPrice !== priceRange.max) && (
            <Badge variant="secondary" className="gap-1">
              ${filters.minPrice} - ${filters.maxPrice}
              <button
                onClick={() =>
                  onFiltersChange({
                    ...filters,
                    minPrice: priceRange.min,
                    maxPrice: priceRange.max,
                  })
                }
                aria-label="Remove price filter"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {filters.minRating > 0 && (
            <Badge variant="secondary" className="gap-1">
              {filters.minRating}+ stars
              <button
                onClick={() => onFiltersChange({ ...filters, minRating: 0 })}
                aria-label="Remove rating filter"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          <button
            onClick={resetFilters}
            className="text-xs font-medium text-primary hover:underline"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  )
}
