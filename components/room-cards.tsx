import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users } from "lucide-react"
import type { RoomType } from "@/lib/hotels-data"

interface RoomCardsProps {
  rooms: RoomType[]
}

export function RoomCards({ rooms }: RoomCardsProps) {
  return (
    <div>
      <h2 className="mb-4 font-serif text-xl font-semibold text-foreground">
        Room Types & Prices
      </h2>
      <div className="flex flex-col gap-3">
        {rooms.map((room) => (
          <Card key={room.name} className="border-border bg-card">
            <CardContent className="flex items-center justify-between p-4">
              <div className="flex flex-col gap-1">
                <h3 className="font-medium text-card-foreground">{room.name}</h3>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Users className="h-3.5 w-3.5" />
                  Up to {room.capacity} {room.capacity === 1 ? "guest" : "guests"}
                </div>
              </div>
              <Badge className="text-sm">
                ${room.price}/night
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
