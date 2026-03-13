import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { HotelListing } from "@/components/hotel-listing"
import { MapSection } from "@/components/map-section"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <HotelListing />
        <MapSection />
      </main>
      <SiteFooter />
    </div>
  )
}
