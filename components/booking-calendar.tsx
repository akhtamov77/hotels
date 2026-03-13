"use client"

import { useState } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CalendarDays, Users } from "lucide-react"
import type { DateRange } from "react-day-picker"
import type { RoomType } from "@/lib/hotels-data"

interface BookingCalendarProps {
  rooms: RoomType[]
  bookedDates: string[]
  pricePerNight: number
}

export function BookingCalendar({
  rooms,
  bookedDates,
  pricePerNight,
}: BookingCalendarProps) {
  const [dateRange, setDateRange] = useState<DateRange | undefined>()
  const [selectedRoom, setSelectedRoom] = useState<string>(rooms[0]?.name || "")
  const [guests, setGuests] = useState("1")

  const bookedDateObjects = bookedDates.map((d) => new Date(d + "T00:00:00"))

  const selectedRoomData = rooms.find((r) => r.name === selectedRoom)
  const nightCount =
    dateRange?.from && dateRange?.to
      ? Math.ceil(
          (dateRange.to.getTime() - dateRange.from.getTime()) /
            (1000 * 60 * 60 * 24)
        )
      : 0

  const totalPrice = nightCount * (selectedRoomData?.price || pricePerNight)

  const isDateBooked = (date: Date) => {
    return bookedDateObjects.some(
      (booked) =>
        booked.getFullYear() === date.getFullYear() &&
        booked.getMonth() === date.getMonth() &&
        booked.getDate() === date.getDate()
    )
  }

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 font-serif text-lg text-card-foreground">
          <CalendarDays className="h-5 w-5 text-primary" />
          Book Your Stay
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Prices include all fees
        </p>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        {/* Price display */}
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-card-foreground">
            ${selectedRoomData?.price || pricePerNight}
          </span>
          <span className="text-sm text-muted-foreground">/ night</span>
        </div>

        {/* Room selector */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-card-foreground">
            Room Type
          </label>
          <Select value={selectedRoom} onValueChange={setSelectedRoom}>
            <SelectTrigger className="bg-card text-card-foreground">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {rooms.map((room) => (
                <SelectItem key={room.name} value={room.name}>
                  {room.name} - ${room.price}/night
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Guests */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-card-foreground">
            <Users className="mr-1.5 inline h-4 w-4" />
            Guests
          </label>
          <Select value={guests} onValueChange={setGuests}>
            <SelectTrigger className="bg-card text-card-foreground">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Array.from(
                { length: selectedRoomData?.capacity || 2 },
                (_, i) => (
                  <SelectItem key={i + 1} value={String(i + 1)}>
                    {i + 1} {i === 0 ? "guest" : "guests"}
                  </SelectItem>
                )
              )}
            </SelectContent>
          </Select>
        </div>

        {/* Calendar */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-card-foreground">
            Select dates
          </label>
          <div className="rounded-lg border border-border p-1">
            <Calendar
              mode="range"
              selected={dateRange}
              onSelect={setDateRange}
              numberOfMonths={1}
              disabled={(date) =>
                date < new Date() || isDateBooked(date)
              }
              modifiers={{
                booked: bookedDateObjects,
              }}
              modifiersClassNames={{
                booked: "line-through text-destructive opacity-50",
              }}
              className="mx-auto"
            />
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Dates with strikethrough are unavailable.
          </p>
        </div>

        {/* Summary */}
        {nightCount > 0 && (
          <div className="rounded-lg bg-secondary p-4">
            <div className="flex items-center justify-between text-sm text-secondary-foreground">
              <span>
                ${selectedRoomData?.price || pricePerNight} x {nightCount}{" "}
                {nightCount === 1 ? "night" : "nights"}
              </span>
              <span className="font-semibold">${totalPrice}</span>
            </div>
            <div className="mt-2 border-t border-border pt-2">
              <div className="flex items-center justify-between font-semibold text-card-foreground">
                <span>Total</span>
                <span className="text-lg">${totalPrice}</span>
              </div>
            </div>
          </div>
        )}

        <Button size="lg" className="w-full text-base">
          {nightCount > 0 ? `Reserve - $${totalPrice}` : "Select dates to book"}
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          {"You won't be charged yet"}
        </p>
      </CardContent>
    </Card>
  )
}
