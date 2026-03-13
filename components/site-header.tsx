"use client"

import Link from "next/link"
import { MapPin, Search } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <MapPin className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-serif text-xl font-bold text-foreground">StayFinder</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Hotels
          </Link>
          <Link href="/#map" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Map
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="text-muted-foreground" aria-label="Search">
            <Search className="h-4 w-4" />
          </Button>
          <Button size="sm" className="hidden sm:inline-flex">Book Now</Button>
        </div>
      </div>
    </header>
  )
}
