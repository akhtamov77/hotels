import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, MapPin } from "lucide-react"
import { hotels } from "@/lib/hotels-data"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { HotelDetailClient } from "@/components/hotel-detail-client"
import { Button } from "@/components/ui/button"

interface HotelPageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return hotels.map((hotel) => ({ id: hotel.id }))
}

export async function generateMetadata({ params }: HotelPageProps) {
  const { id } = await params
  const hotel = hotels.find((h) => h.id === id)
  if (!hotel) return { title: "Hotel Not Found" }
  return {
    title: `${hotel.name} | StayFinder`,
    description: hotel.description.slice(0, 160),
  }
}

export default async function HotelPage({ params }: HotelPageProps) {
  const { id } = await params
  const hotel = hotels.find((h) => h.id === id)

  if (!hotel) {
    notFound()
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
          {/* Back nav */}
          <Link href="/">
            <Button variant="ghost" size="sm" className="mb-4 gap-1.5 text-muted-foreground">
              <ArrowLeft className="h-4 w-4" />
              Back to all hotels
            </Button>
          </Link>

          {/* Header */}
          <div className="mb-6">
            <h1 className="font-serif text-3xl font-bold text-foreground lg:text-4xl text-balance">
              {hotel.name}
            </h1>
            <div className="mt-2 flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{hotel.location}</span>
              <span className="text-border">|</span>
              <span>{hotel.reviewCount} reviews</span>
            </div>
          </div>

          <HotelDetailClient hotel={hotel} />
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
