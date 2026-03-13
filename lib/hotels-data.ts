export interface RoomType {
  name: string
  price: number
  capacity: number
}

export interface Hotel {
  id: string
  name: string
  location: string
  city: string
  country: string
  description: string
  rating: number
  reviewCount: number
  pricePerNight: number
  images: string[]
  coordinates: { lat: number; lng: number }
  rooms: RoomType[]
  amenities: string[]
  bookedDates: string[]
}

export const hotels: Hotel[] = [
  {
    id: "grand-marina-resort",
    name: "Grand Marina Resort",
    location: "Santorini, Greece",
    city: "Santorini",
    country: "Greece",
    description:
      "Perched on the caldera cliffs of Santorini, the Grand Marina Resort offers breathtaking views of the Aegean Sea and the iconic sunset. Each suite is designed with traditional Cycladic architecture and modern luxury, featuring private infinity pools, marble bathrooms, and curated art. Enjoy world-class Mediterranean cuisine at our rooftop restaurant or unwind at our cliff-side spa. Perfect for honeymooners and travelers seeking an unforgettable Greek island experience.",
    rating: 4.8,
    reviewCount: 342,
    pricePerNight: 320,
    images: [
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
    ],
    coordinates: { lat: 36.4618, lng: 25.3753 },
    rooms: [
      { name: "Deluxe Sea View", price: 320, capacity: 2 },
      { name: "Premium Suite", price: 480, capacity: 2 },
      { name: "Royal Villa", price: 750, capacity: 4 },
    ],
    amenities: ["Wi-Fi", "Pool", "Spa", "Restaurant", "Bar", "Room Service", "Parking", "Airport Shuttle"],
    bookedDates: ["2026-03-05", "2026-03-06", "2026-03-07", "2026-03-12", "2026-03-13", "2026-03-20", "2026-03-21", "2026-03-22"],
  },
  {
    id: "alpine-lodge-zermatt",
    name: "Alpine Lodge Zermatt",
    location: "Zermatt, Switzerland",
    city: "Zermatt",
    country: "Switzerland",
    description:
      "Nestled at the foot of the Matterhorn, Alpine Lodge Zermatt combines Swiss precision with mountain warmth. Our timber-clad rooms feature panoramic windows, heated floors, and hand-crafted furniture. After a day of skiing or hiking, relax in our wood-fired sauna or enjoy a fondue dinner with stunning mountain views. The lodge is steps away from the Gornergrat railway and the charming car-free village center.",
    rating: 4.6,
    reviewCount: 218,
    pricePerNight: 275,
    images: [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80",
    ],
    coordinates: { lat: 46.0207, lng: 7.7491 },
    rooms: [
      { name: "Mountain View Room", price: 275, capacity: 2 },
      { name: "Family Suite", price: 420, capacity: 4 },
      { name: "Penthouse Chalet", price: 650, capacity: 6 },
    ],
    amenities: ["Wi-Fi", "Spa", "Restaurant", "Bar", "Ski Storage", "Fireplace", "Parking"],
    bookedDates: ["2026-03-10", "2026-03-11", "2026-03-15", "2026-03-16", "2026-03-17"],
  },
  {
    id: "oceanfront-bali",
    name: "Oceanfront Bali Retreat",
    location: "Ubud, Bali",
    city: "Ubud",
    country: "Indonesia",
    description:
      "Escape to the lush jungles of Ubud at our Oceanfront Bali Retreat. Surrounded by terraced rice paddies and tropical gardens, each villa features open-air living, a private plunge pool, and handwoven bamboo furnishings. Experience authentic Balinese culture with temple visits, cooking classes, and traditional spa rituals. Our farm-to-table restaurant serves organic cuisine sourced from our own gardens.",
    rating: 4.9,
    reviewCount: 456,
    pricePerNight: 195,
    images: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
    ],
    coordinates: { lat: -8.5069, lng: 115.2625 },
    rooms: [
      { name: "Garden Villa", price: 195, capacity: 2 },
      { name: "Pool Villa", price: 310, capacity: 2 },
      { name: "Royal Pavilion", price: 520, capacity: 4 },
    ],
    amenities: ["Wi-Fi", "Pool", "Spa", "Restaurant", "Yoga Studio", "Bicycle Rental", "Airport Shuttle", "Laundry"],
    bookedDates: ["2026-03-02", "2026-03-03", "2026-03-04", "2026-03-18", "2026-03-19", "2026-03-25"],
  },
  {
    id: "palazzo-venezia",
    name: "Palazzo Venezia",
    location: "Venice, Italy",
    city: "Venice",
    country: "Italy",
    description:
      "A restored 15th-century palazzo on the Grand Canal, Palazzo Venezia offers an authentic Venetian experience with modern comforts. Each room is adorned with Murano glass chandeliers, frescoed ceilings, and antique furnishings. Step out to St. Mark's Square in minutes, or take a private gondola from our canal entrance. Our rooftop terrace offers panoramic views of the lagoon at sunset.",
    rating: 4.7,
    reviewCount: 289,
    pricePerNight: 410,
    images: [
      "https://images.unsplash.com/photo-1455587734955-081b22074882?w=800&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
    ],
    coordinates: { lat: 45.4408, lng: 12.3155 },
    rooms: [
      { name: "Canal View Room", price: 410, capacity: 2 },
      { name: "Grand Suite", price: 580, capacity: 2 },
      { name: "Doge's Apartment", price: 890, capacity: 4 },
    ],
    amenities: ["Wi-Fi", "Restaurant", "Bar", "Room Service", "Concierge", "Laundry", "Airport Shuttle"],
    bookedDates: ["2026-03-08", "2026-03-09", "2026-03-14", "2026-03-23", "2026-03-24"],
  },
  {
    id: "sakura-hotel-tokyo",
    name: "Sakura Hotel Tokyo",
    location: "Shibuya, Tokyo",
    city: "Tokyo",
    country: "Japan",
    description:
      "Located in the heart of Shibuya, Sakura Hotel Tokyo blends Japanese minimalism with contemporary design. Rooms feature tatami-mat seating areas, rain showers, and floor-to-ceiling windows overlooking the bustling city. Explore Meiji Shrine, Harajuku, and Shibuya Crossing all within walking distance. Our onsen-inspired spa and kaiseki restaurant bring authentic Japanese culture to your stay.",
    rating: 4.5,
    reviewCount: 567,
    pricePerNight: 180,
    images: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80",
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&q=80",
    ],
    coordinates: { lat: 35.6595, lng: 139.7004 },
    rooms: [
      { name: "Standard Room", price: 180, capacity: 2 },
      { name: "Deluxe Room", price: 260, capacity: 2 },
      { name: "Executive Suite", price: 420, capacity: 3 },
    ],
    amenities: ["Wi-Fi", "Spa", "Restaurant", "Bar", "Gym", "Laundry", "Concierge", "Parking"],
    bookedDates: ["2026-03-01", "2026-03-06", "2026-03-07", "2026-03-16", "2026-03-17", "2026-03-26", "2026-03-27"],
  },
  {
    id: "riad-marrakech",
    name: "Riad Al Mounia",
    location: "Medina, Marrakech",
    city: "Marrakech",
    country: "Morocco",
    description:
      "Step into a world of intricate zellige tiles, fragrant orange trees, and the gentle sound of fountain water at Riad Al Mounia. This lovingly restored riad sits within the ancient Medina walls, just minutes from Jemaa el-Fnaa square. Each room tells a story through hand-carved plaster, silk textiles, and Berber carpets. Wake to a rooftop breakfast overlooking the Atlas Mountains.",
    rating: 4.4,
    reviewCount: 198,
    pricePerNight: 145,
    images: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
      "https://images.unsplash.com/photo-1455587734955-081b22074882?w=800&q=80",
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    ],
    coordinates: { lat: 31.6295, lng: -7.9811 },
    rooms: [
      { name: "Garden Room", price: 145, capacity: 2 },
      { name: "Superior Room", price: 210, capacity: 2 },
      { name: "Royal Suite", price: 380, capacity: 3 },
    ],
    amenities: ["Wi-Fi", "Pool", "Spa", "Restaurant", "Rooftop Terrace", "Airport Shuttle", "Laundry"],
    bookedDates: ["2026-03-03", "2026-03-04", "2026-03-11", "2026-03-12", "2026-03-19", "2026-03-20"],
  },
  {
    id: "coastal-haven-maldives",
    name: "Coastal Haven Maldives",
    location: "Ari Atoll, Maldives",
    city: "Ari Atoll",
    country: "Maldives",
    description:
      "Suspended over crystal-clear turquoise waters, Coastal Haven Maldives redefines paradise. Our overwater villas feature glass-floor panels, private decks with direct ocean access, and outdoor rain showers. Snorkel among vibrant coral reefs steps from your villa, dine under the stars at our underwater restaurant, or simply drift in the infinity pool that merges with the horizon.",
    rating: 4.9,
    reviewCount: 412,
    pricePerNight: 580,
    images: [
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80",
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    ],
    coordinates: { lat: 3.8480, lng: 72.8263 },
    rooms: [
      { name: "Beach Villa", price: 580, capacity: 2 },
      { name: "Overwater Suite", price: 820, capacity: 2 },
      { name: "Presidential Villa", price: 1200, capacity: 4 },
    ],
    amenities: ["Wi-Fi", "Pool", "Spa", "Restaurant", "Bar", "Water Sports", "Diving Center", "Room Service", "Airport Shuttle"],
    bookedDates: ["2026-03-05", "2026-03-06", "2026-03-07", "2026-03-13", "2026-03-14", "2026-03-21", "2026-03-22", "2026-03-23"],
  },
  {
    id: "the-manhattan-club",
    name: "The Manhattan Club",
    location: "Midtown, New York",
    city: "New York",
    country: "USA",
    description:
      "In the heart of Manhattan, steps from Central Park, Times Square, and Broadway, The Manhattan Club delivers a sophisticated urban retreat. Sleek rooms feature floor-to-ceiling windows with sweeping skyline views, marble bathrooms, and smart home controls. Our rooftop bar is the perfect spot for cocktails at sunset, while the on-site brasserie serves New American cuisine crafted by a Michelin-trained chef.",
    rating: 4.3,
    reviewCount: 634,
    pricePerNight: 350,
    images: [
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80",
      "https://images.unsplash.com/photo-1455587734955-081b22074882?w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    ],
    coordinates: { lat: 40.7648, lng: -73.9808 },
    rooms: [
      { name: "City View Room", price: 350, capacity: 2 },
      { name: "Park Suite", price: 520, capacity: 2 },
      { name: "Penthouse Suite", price: 950, capacity: 4 },
    ],
    amenities: ["Wi-Fi", "Gym", "Restaurant", "Bar", "Room Service", "Concierge", "Laundry", "Parking"],
    bookedDates: ["2026-03-02", "2026-03-03", "2026-03-09", "2026-03-10", "2026-03-15", "2026-03-16", "2026-03-24", "2026-03-25"],
  },
]

export const allCities = [...new Set(hotels.map((h) => h.city))]
export const allCountries = [...new Set(hotels.map((h) => h.country))]
export const priceRange = {
  min: Math.min(...hotels.map((h) => h.pricePerNight)),
  max: Math.max(...hotels.map((h) => h.pricePerNight)),
}
