import Link from "next/link"
import { MapPin } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <MapPin className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-serif text-xl font-bold text-foreground">StayFinder</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Discover and book the world&apos;s finest hotels. Your perfect stay awaits.
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Explore</h4>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-foreground">All Hotels</Link></li>
              <li><Link href="/#map" className="hover:text-foreground">Map View</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Destinations</h4>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li>Santorini, Greece</li>
              <li>Bali, Indonesia</li>
              <li>Tokyo, Japan</li>
              <li>New York, USA</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Support</h4>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li>Help Center</li>
              <li>Cancellation Policy</li>
              <li>Contact Us</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          2026 StayFinder. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
