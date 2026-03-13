"use client"

import { Search } from "lucide-react"

interface HeroSectionProps {
  onSearch: (query: string) => void
}

export function HeroSection({ onSearch }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-foreground py-20 lg:py-28">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=60')] bg-cover bg-center opacity-20" />
      <div className="relative mx-auto max-w-7xl px-4 text-center lg:px-8">
        <h1 className="font-serif text-4xl font-bold leading-tight text-background md:text-5xl lg:text-6xl text-balance">
          Find Your Perfect Stay
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-background/70">
          Discover handpicked hotels across the world. From luxury resorts to charming boutique stays, your next adventure starts here.
        </p>
        <div className="mx-auto mt-8 max-w-xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by hotel name or city..."
              onChange={(e) => onSearch(e.target.value)}
              className="h-14 w-full rounded-xl border-0 bg-card pl-12 pr-4 text-foreground shadow-lg ring-1 ring-border placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
