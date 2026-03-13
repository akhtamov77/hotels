import {
  Wifi,
  Car,
  Waves,
  UtensilsCrossed,
  Wine,
  Dumbbell,
  Shirt,
  ConciergeBell,
  Plane,
  Bike,
  Flame,
  Anchor,
  type LucideIcon,
} from "lucide-react"

const amenityIcons: Record<string, LucideIcon> = {
  "Wi-Fi": Wifi,
  Parking: Car,
  Pool: Waves,
  Restaurant: UtensilsCrossed,
  Bar: Wine,
  Gym: Dumbbell,
  Laundry: Shirt,
  Concierge: ConciergeBell,
  "Airport Shuttle": Plane,
  "Bicycle Rental": Bike,
  Fireplace: Flame,
  "Water Sports": Anchor,
  Spa: Waves,
  "Room Service": ConciergeBell,
  "Rooftop Terrace": Flame,
  "Yoga Studio": Dumbbell,
  "Ski Storage": Anchor,
  "Diving Center": Anchor,
}

interface AmenitiesListProps {
  amenities: string[]
}

export function AmenitiesList({ amenities }: AmenitiesListProps) {
  return (
    <div>
      <h2 className="mb-4 font-serif text-xl font-semibold text-foreground">
        What this place offers
      </h2>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {amenities.map((amenity) => {
          const Icon = amenityIcons[amenity] || Wifi
          return (
            <div
              key={amenity}
              className="flex items-center gap-3 rounded-lg border border-border bg-card p-3"
            >
              <Icon className="h-5 w-5 shrink-0 text-muted-foreground" />
              <span className="text-sm text-card-foreground">{amenity}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
