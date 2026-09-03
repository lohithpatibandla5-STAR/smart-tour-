import { Destination } from '../types';

export const WORLD_DESTINATIONS_DATA: Destination[] = [
  // ==========================================
  // 🌏 ASIA
  // ==========================================
  {
    id: 'tokyo-japan',
    name: 'Tokyo & Shibuya Crossing',
    city: 'Tokyo',
    state: 'Tokyo Prefecture',
    country: 'Japan',
    continent: 'Asia',
    flagEmoji: '🇯🇵',
    category: 'City & Culture',
    rating: 4.9,
    reviewsCount: 342000,
    description: 'Electric neon megalopolis where ancient Senso-ji shrine traditions meet futuristic Shibuya skylines.',
    longDescription: 'Tokyo seamlessly blends ultramodern skyscrapers with historic temples. Experience the pulse of Shibuya Scramble Crossing, the serene tranquility of Meiji Jingu shrine, the historic alleys of Asakusa, and world-class Michelin dining.',
    heroImage: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 35.6595,
    lng: 139.7005,
    currentCrowdLevel: 'high',
    currentCrowdScore: 89,
    bestTimeToVisit: 'March to May (Cherry Blossom) & October to November (Autumn leaves)',
    peakVisitingHours: '05:00 PM - 09:30 PM (Evening commute & nightlife)',
    lessCrowdedTimings: '06:30 AM - 09:00 AM (Serene temples and clear morning streets)',
    entryFee: 'Free (Public Crossing) / ¥1,000 Shibuya Sky Observation Deck',
    timings: '24/7 Open',
    estimatedVisitDuration: '3 - 5 Days',
    suggestedTransport: 'Tokyo Metro JR Yamanote Line to Shibuya Station (Hachiko Exit)',
    weather: {
      temp: 21,
      condition: 'Clear skies with vibrant evening illumination',
      icon: '🗼'
    },
    tags: ['Megacity', 'Shibuya Crossing', 'Shinto Shrines', 'Anime & Tech', 'Michelin Food'],
    smartTip: 'Visit the Shibuya Sky observation deck right at twilight to witness millions of city lights turning on simultaneously.',
    nearbyAttractionIds: ['kyoto-japan', 'seoul-south-korea'],
    alternativeIds: ['kyoto-japan'],
    hourlyCrowd: [
      { hour: 7, label: '7 AM', level: 'low', percentage: 25 },
      { hour: 11, label: '11 AM', level: 'moderate', percentage: 60 },
      { hour: 14, label: '2 PM', level: 'moderate', percentage: 70 },
      { hour: 18, label: '6 PM', level: 'high', percentage: 95, isPeak: true },
      { hour: 21, label: '9 PM', level: 'high', percentage: 88 }
    ],
    hotels: [
      {
        id: 'h-tokyo-1',
        name: 'Cerulean Tower Tokyu Hotel',
        rating: 4.8,
        pricePerNight: 28000,
        distance: '5 mins walk from Shibuya Crossing',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Skyline Luxury'
      }
    ],
    restaurants: [
      {
        id: 'r-tokyo-1',
        name: 'Ichiran Shibuya',
        cuisine: 'Authentic Tonkotsu Ramen',
        rating: 4.9,
        priceRange: '¥1,200 - ¥2,000 per person',
        distance: 'B1F, Jinnan 1-22-7',
        specialty: 'Customizable solo ramen tasting booths'
      }
    ]
  },
  {
    id: 'kyoto-japan',
    name: 'Kyoto & Fushimi Inari Shrine',
    city: 'Kyoto',
    state: 'Kansai Region',
    country: 'Japan',
    continent: 'Asia',
    flagEmoji: '🇯🇵',
    category: 'Historical Places',
    rating: 4.9,
    reviewsCount: 298000,
    description: 'Ancient imperial capital of 10,000 vermilion Torii gates, zen bamboo groves, and golden pavilions.',
    longDescription: 'Kyoto was Japan’s imperial capital for over a millennium. Walk through the hypnotic Senbon Torii gates winding up Mount Inari, wander Arashiyama Bamboo Grove at dawn, and explore preserved Gion geisha districts.',
    heroImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 34.9671,
    lng: 135.7727,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 68,
    bestTimeToVisit: '06:00 AM - 07:30 AM (Completely empty torii mountain paths)',
    peakVisitingHours: '10:30 AM - 04:30 PM (Heavy bus tours)',
    lessCrowdedTimings: 'Early morning sunrise or post 08:00 PM with lantern light',
    entryFee: 'Free (Shrine Grounds open 24/7)',
    timings: 'Open 24 Hours',
    estimatedVisitDuration: '2 - 3.5 hours',
    suggestedTransport: 'JR Nara Line from Kyoto Station to JR Inari Station (5 minutes)',
    weather: {
      temp: 19,
      condition: 'Peaceful morning mountain mist',
      icon: '⛩️'
    },
    tags: ['UNESCO Heritage', 'Torii Gates', 'Zen Gardens', 'Tea Ceremony', 'Geisha District'],
    smartTip: 'Hike past the halfway point (Yotsutsuji intersection) on Mount Inari; 90% of tourists turn back early, leaving the upper mountain shrines peaceful.',
    nearbyAttractionIds: ['tokyo-japan'],
    alternativeIds: ['tokyo-japan'],
    hourlyCrowd: [
      { hour: 6, label: '6 AM', level: 'low', percentage: 15 },
      { hour: 9, label: '9 AM', level: 'moderate', percentage: 55 },
      { hour: 13, label: '1 PM', level: 'high', percentage: 88, isPeak: true },
      { hour: 17, label: '5 PM', level: 'moderate', percentage: 50 },
      { hour: 20, label: '8 PM', level: 'low', percentage: 20 }
    ],
    hotels: [
      {
        id: 'h-kyoto-1',
        name: 'The Ritz-Carlton Kyoto',
        rating: 4.9,
        pricePerNight: 45000,
        distance: 'Overlooking Kamogawa River',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Luxury Zen Ryokan'
      }
    ],
    restaurants: [
      {
        id: 'r-kyoto-1',
        name: 'Gion Karyo',
        cuisine: 'Seasonal Kaiseki Course',
        rating: 4.9,
        priceRange: '¥8,000 - ¥15,000',
        distance: 'Gion District',
        specialty: 'Traditional Kyoto multi-course culinary art'
      }
    ]
  },
  {
    id: 'dubai-uae',
    name: 'Dubai & Burj Khalifa',
    city: 'Dubai',
    state: 'Dubai Emirate',
    country: 'UAE',
    continent: 'Asia',
    flagEmoji: '🇦🇪',
    category: 'Iconic Wonders',
    rating: 4.9,
    reviewsCount: 410000,
    description: 'The pinnacle of architectural ambition with the world’s tallest tower, desert safaris, and luxury palm archipelagos.',
    longDescription: 'Dubai stands as a global beacon of innovation and luxury. Soar 828 meters above the Arabian Gulf at Burj Khalifa, witness the choreographed Dubai Fountain show, cruise the Marina, and glide across golden desert dunes.',
    heroImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1526495124232-a04e1849168c?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 25.1972,
    lng: 55.2744,
    currentCrowdLevel: 'high',
    currentCrowdScore: 85,
    bestTimeToVisit: 'November to March (Pleasant 24°C winter climate)',
    peakVisitingHours: '05:30 PM - 08:30 PM (Sunset observation deck slots)',
    lessCrowdedTimings: '08:30 AM - 10:30 AM (Clear sky morning elevator slots)',
    entryFee: 'AED 179 - AED 399 (At The Top Levels 124 & 148)',
    timings: '08:30 AM - 11:00 PM Daily',
    estimatedVisitDuration: '2 - 3 hours',
    suggestedTransport: 'Dubai Metro Red Line to Burj Khalifa / Dubai Mall Station with air-conditioned travellators',
    weather: {
      temp: 29,
      condition: 'Warm sunshine and desert breeze',
      icon: '🏙️'
    },
    tags: ['World’s Tallest Tower', 'Luxury Desert Safari', 'Palm Jumeirah', 'Dubai Mall', 'Fountain Show'],
    smartTip: 'Book "At The Top" tickets online 2 weeks in advance for the 08:30 AM morning slot for zero queue and 360-degree clear visibility across the Persian Gulf.',
    nearbyAttractionIds: ['cairo-egypt'],
    alternativeIds: ['singapore-marina'],
    hourlyCrowd: [
      { hour: 9, label: '9 AM', level: 'low', percentage: 30 },
      { hour: 13, label: '1 PM', level: 'moderate', percentage: 65 },
      { hour: 17, label: '5 PM', level: 'high', percentage: 94, isPeak: true },
      { hour: 20, label: '8 PM', level: 'high', percentage: 90 },
      { hour: 22, label: '10 PM', level: 'moderate', percentage: 55 }
    ],
    hotels: [
      {
        id: 'h-dubai-1',
        name: 'Armani Hotel Dubai (Inside Burj Khalifa)',
        rating: 4.9,
        pricePerNight: 55000,
        distance: 'Directly inside Burj Khalifa',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80',
        tag: 'Ultra Luxury Tower Living'
      }
    ],
    restaurants: [
      {
        id: 'r-dubai-1',
        name: 'At.mosphere Level 122',
        cuisine: 'Modern European & Seafood',
        rating: 4.8,
        priceRange: 'AED 450 - AED 900',
        distance: 'Level 122, Burj Khalifa',
        specialty: 'High Tea & Wagyu Beef 442 meters above ground'
      }
    ]
  },
  {
    id: 'singapore-marina',
    name: 'Singapore & Gardens by the Bay',
    city: 'Singapore',
    state: 'Central Region',
    country: 'Singapore',
    continent: 'Asia',
    flagEmoji: '🇸🇬',
    category: 'Nature',
    rating: 4.9,
    reviewsCount: 380000,
    description: 'Futuristic Garden City featuring the vertical Supertree Grove, Cloud Forest mist dome, and Marina Bay Sands.',
    longDescription: 'Singapore is the world’s greenest futuristic metropolis. Marvel at the 50-meter-tall Supertrees connected by the OCBC Skyway, experience the 35-meter indoor waterfall in the misty Cloud Forest conservatory, and watch the Spectra light show at Marina Bay.',
    heroImage: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506351421178-63b52a2d2562?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 1.2816,
    lng: 103.8636,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 65,
    bestTimeToVisit: 'Year-round; best outdoor evening garden breeze 06:30 PM',
    peakVisitingHours: '04:00 PM - 08:30 PM (Garden Rhapsody light shows at 7:45 & 8:45 PM)',
    lessCrowdedTimings: '09:00 AM - 11:30 AM (Cloud Forest & Flower Dome conservatories)',
    entryFee: 'Outdoor Gardens Free / SGD 32 Double Domes Conservatory Ticket',
    timings: 'Outdoor Gardens 05:00 AM - 02:00 AM / Domes 09:00 AM - 09:00 PM',
    estimatedVisitDuration: '3 - 5 hours',
    suggestedTransport: 'MRT Bayfront Station (Circle / Downtown line, Exit B)',
    weather: {
      temp: 28,
      condition: 'Tropical breeze with lush garden mist',
      icon: '🌺'
    },
    tags: ['Supertree Grove', 'Cloud Forest Waterfall', 'Marina Bay Sands', 'Eco Architecture', 'Garden City'],
    smartTip: 'Lie down directly beneath the Supertree Grove at 7:40 PM on the wooden decks for an immersive 360° view of the Garden Rhapsody music & light show.',
    nearbyAttractionIds: ['bangkok-thailand', 'bali-indonesia'],
    alternativeIds: ['bali-indonesia'],
    hourlyCrowd: [
      { hour: 9, label: '9 AM', level: 'low', percentage: 28 },
      { hour: 12, label: '12 PM', level: 'moderate', percentage: 58 },
      { hour: 16, label: '4 PM', level: 'moderate', percentage: 72 },
      { hour: 19, label: '7 PM', level: 'high', percentage: 92, isPeak: true },
      { hour: 21, label: '9 PM', level: 'moderate', percentage: 60 }
    ],
    hotels: [
      {
        id: 'h-sg-1',
        name: 'Marina Bay Sands Hotel',
        rating: 4.9,
        pricePerNight: 42000,
        distance: 'Direct bridge connection to Gardens by the Bay',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'World-Famous Infinity Pool'
      }
    ],
    restaurants: [
      {
        id: 'r-sg-1',
        name: 'Satay by the Bay',
        cuisine: 'Singaporean Street Food & BBQ Satay',
        rating: 4.7,
        priceRange: 'SGD 15 - SGD 35',
        distance: 'Inside Gardens by the Bay',
        specialty: 'Charcoal grilled chicken & mutton satay skewers with peanut gravy'
      }
    ]
  },
  {
    id: 'bangkok-thailand',
    name: 'Bangkok & Wat Arun',
    city: 'Bangkok',
    state: 'Central Thailand',
    country: 'Thailand',
    continent: 'Asia',
    flagEmoji: '🇹🇭',
    category: 'Temples',
    rating: 4.8,
    reviewsCount: 310000,
    description: 'Temple of Dawn rising on the Chao Phraya River with iridescent porcelain mosaic spires.',
    longDescription: 'Bangkok is a sensory wonderland of gilded Buddhist temples, bustling night markets, and delicious street gastronomy. Wat Arun (Temple of Dawn) features an 82-meter central prang encrusted in colorful Chinese ceramic porcelain fragments that shimmer at sunrise and sunset.',
    heroImage: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1563492065599-3580f777d066?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513415564515-763d91423bdd?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 13.7437,
    lng: 100.4888,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 72,
    bestTimeToVisit: 'November to February (Cool dry season)',
    peakVisitingHours: '10:30 AM - 03:30 PM (Midday river cruise dropoffs)',
    lessCrowdedTimings: '08:00 AM - 09:30 AM & 04:30 PM - 05:45 PM',
    entryFee: 'THB 100 (~$3 USD)',
    timings: '08:00 AM - 06:00 PM Daily',
    estimatedVisitDuration: '1.5 - 2.5 hours',
    suggestedTransport: 'Chao Phraya Express Boat (Blue Flag tourist boat or Orange Flag local boat to Wat Arun Pier)',
    weather: {
      temp: 31,
      condition: 'Warm tropical sunshine with river breeze',
      icon: '🛕'
    },
    tags: ['Temple of Dawn', 'Grand Palace', 'Chao Phraya River', 'Street Food Capital', 'Floating Markets'],
    smartTip: 'Cross the river by ferry to the rooftop cafes on the Tha Tien side around 05:30 PM to photograph Wat Arun lit up in brilliant gold as the sun sets behind it.',
    nearbyAttractionIds: ['phuket-thailand', 'singapore-marina'],
    alternativeIds: ['phuket-thailand'],
    hourlyCrowd: [
      { hour: 8, label: '8 AM', level: 'low', percentage: 22 },
      { hour: 11, label: '11 AM', level: 'high', percentage: 85, isPeak: true },
      { hour: 14, label: '2 PM', level: 'high', percentage: 88, isPeak: true },
      { hour: 17, label: '5 PM', level: 'moderate', percentage: 65 },
      { hour: 18, label: '6 PM', level: 'low', percentage: 35 }
    ],
    hotels: [
      {
        id: 'h-bkk-1',
        name: 'The Peninsula Bangkok',
        rating: 4.9,
        pricePerNight: 24000,
        distance: 'Riverside with private river shuttle',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Iconic Riverfront Sanctuary'
      }
    ],
    restaurants: [
      {
        id: 'r-bkk-1',
        name: 'Thipsamai Pad Thai',
        cuisine: 'World-Renowned Thai Street Cuisine',
        rating: 4.8,
        priceRange: 'THB 120 - THB 300',
        distance: 'Maha Chai Road',
        specialty: 'Original Pad Thai wrapped in paper-thin golden egg omelette'
      }
    ]
  },
  {
    id: 'phuket-thailand',
    name: 'Phuket & Phi Phi Islands',
    city: 'Phuket',
    state: 'Phuket Province',
    country: 'Thailand',
    continent: 'Asia',
    flagEmoji: '🇹🇭',
    category: 'Beaches',
    rating: 4.8,
    reviewsCount: 265000,
    description: 'Emerald Andaman waters, dramatic limestone karst sea cliffs, and lively coastal coves.',
    longDescription: 'Phuket is Thailand’s largest tropical island paradise. Take speedboats to Maya Bay and the limestone cliffs of Phi Phi Leh, snorkel in crystal-clear turquoise lagoons, explore colorful Sino-Portuguese Old Phuket Town, and marvel at the 45-meter marble Big Buddha atop Nakkerd Hill.',
    heroImage: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1537956965359-7573183d1f57?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 7.8804,
    lng: 98.3923,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 62,
    bestTimeToVisit: 'November to April (Calm blue waters and clear skies)',
    peakVisitingHours: '11:00 AM - 03:00 PM at Maya Bay / Patong Beach',
    lessCrowdedTimings: '06:30 AM sunrise boat departures & quiet Kata Noi beaches',
    entryFee: 'THB 400 National Park Entry Fee for Phi Phi Islands',
    timings: 'Island tours operate 06:00 AM - 06:00 PM',
    estimatedVisitDuration: '3 - 5 Days',
    suggestedTransport: 'Speedboat or Catamaran charter from Rassada Pier Phuket',
    weather: {
      temp: 30,
      condition: 'Tropical sunshine with turquoise calm surf',
      icon: '🏝️'
    },
    tags: ['Maya Bay', 'Limestone Karsts', 'Scuba Diving', 'Big Buddha', 'Andaman Paradise'],
    smartTip: 'Book an "Early Bird 6:00 AM" sunrise speedboat tour to Maya Bay to arrive 2 hours before the mass tour boats from Phuket.',
    nearbyAttractionIds: ['bangkok-thailand', 'bali-indonesia'],
    alternativeIds: ['bali-indonesia'],
    hourlyCrowd: [
      { hour: 7, label: '7 AM', level: 'low', percentage: 20 },
      { hour: 11, label: '11 AM', level: 'high', percentage: 86, isPeak: true },
      { hour: 14, label: '2 PM', level: 'high', percentage: 80 },
      { hour: 17, label: '5 PM', level: 'low', percentage: 35 }
    ],
    hotels: [
      {
        id: 'h-phuket-1',
        name: 'The Shore at Katathani',
        rating: 4.9,
        pricePerNight: 32000,
        distance: 'Kata Noi Beachfront',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Private Pool Sea-View Villas'
      }
    ],
    restaurants: [
      {
        id: 'r-phuket-1',
        name: 'Kan Eang @pier',
        cuisine: 'Fresh Andaman Seafood & Southern Thai',
        rating: 4.8,
        priceRange: 'THB 500 - THB 1,200',
        distance: 'Chalong Pier',
        specialty: 'Whole steamed sea bass in lime garlic broth & Andaman tiger prawns'
      }
    ]
  },
  {
    id: 'bali-indonesia',
    name: 'Bali (Ubud & Uluwatu)',
    city: 'Bali',
    state: 'Bali Province',
    country: 'Indonesia',
    continent: 'Asia',
    flagEmoji: '🇮🇩',
    category: 'Nature',
    rating: 4.9,
    reviewsCount: 360000,
    description: 'Island of the Gods with emerald terraced rice fields, sacred water temples, and clifftop sunsets.',
    longDescription: 'Bali enchants travelers with deep spiritual culture and natural drama. Walk through the Tegallalang Rice Terraces, receive blessings at Tirta Empul water temple, watch the sacred Kecak Fire Dance on Uluwatu cliffs overlooking crashing waves, and relax in bohemian Ubud.',
    heroImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=800&q=80'
    ],
    lat: -8.5069,
    lng: 115.2625,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 64,
    bestTimeToVisit: 'April to October (Dry season with blue skies and cool evening breeze)',
    peakVisitingHours: '04:30 PM - 07:00 PM at Uluwatu Sunset Kecak Dance',
    lessCrowdedTimings: '06:00 AM - 08:30 AM (Dew-covered Tegallalang rice paddies)',
    entryFee: 'IDR 50,000 (~$3.50 USD) Temple Entry',
    timings: '07:00 AM - 07:00 PM Daily',
    estimatedVisitDuration: '4 - 7 Days',
    suggestedTransport: 'Private driver / Scooter hire across Gianyar & Badung regencies',
    weather: {
      temp: 28,
      condition: 'Tropical sun with cooling ocean breezes',
      icon: '🌿'
    },
    tags: ['Ubud Rice Terraces', 'Uluwatu Sunset', 'Sacred Water Temples', 'Yoga & Wellness', 'Surfing Coves'],
    smartTip: 'Visit Tegallalang Rice Terraces at 06:15 AM to catch sun rays beaming through the morning palm mist with zero crowds and cooler walking temperatures.',
    nearbyAttractionIds: ['maldives-islands', 'singapore-marina'],
    alternativeIds: ['phuket-thailand'],
    hourlyCrowd: [
      { hour: 6, label: '6 AM', level: 'low', percentage: 14 },
      { hour: 10, label: '10 AM', level: 'moderate', percentage: 60 },
      { hour: 14, label: '2 PM', level: 'moderate', percentage: 70 },
      { hour: 17, label: '5 PM', level: 'high', percentage: 92, isPeak: true },
      { hour: 19, label: '7 PM', level: 'low', percentage: 30 }
    ],
    hotels: [
      {
        id: 'h-bali-1',
        name: 'Viceroy Bali (Ubud)',
        rating: 4.9,
        pricePerNight: 38000,
        distance: 'Valley of the Kings, Ubud',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Jungle Infinity Pool Villas'
      }
    ],
    restaurants: [
      {
        id: 'r-bali-1',
        name: 'Locavore NXT',
        cuisine: 'Indonesian Haute Cuisine & Hyper-local Ingredients',
        rating: 4.9,
        priceRange: 'IDR 1,200,000 - IDR 2,500,000',
        distance: 'Ubud',
        specialty: 'Multi-course avant-garde Indonesian tasting menu'
      }
    ]
  },
  {
    id: 'maldives-islands',
    name: 'Maldives & Overwater Atolls',
    city: 'Male / Ari Atoll',
    state: 'Kaafu & Ari Atolls',
    country: 'Maldives',
    continent: 'Asia',
    flagEmoji: '🇲🇻',
    category: 'Beaches',
    rating: 4.9,
    reviewsCount: 220000,
    description: 'Pristine Indian Ocean archipelago of private overwater villas, coral lagoons, and manta ray sanctuaries.',
    longDescription: 'The Maldives is the world’s quintessential barefoot luxury paradise. Spanning 26 natural coral atolls, visitors swim with whale sharks in South Ari Atoll, snorkel above vivid coral reefs, and sleep over crystal turquoise waters with bioluminescent plankton glowing at night.',
    heroImage: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1540202404-a2f29016b523?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 4.1755,
    lng: 73.5093,
    currentCrowdLevel: 'low',
    currentCrowdScore: 28,
    bestTimeToVisit: 'November to April (Dry northeast monsoon with crystal-clear lagoon visibility)',
    peakVisitingHours: '10:00 AM - 02:00 PM (Reef dive & snorkel excursions)',
    lessCrowdedTimings: 'Private island resorts guarantee ultra-low crowd serenity 24/7',
    entryFee: 'Free 30-day on-arrival visa for all nationalities',
    timings: '24/7 Island access',
    estimatedVisitDuration: '4 - 7 Days',
    suggestedTransport: 'Trans Maldivian Seaplane / Speedboat transfer from Velana International Airport (MLE)',
    weather: {
      temp: 29,
      condition: 'Crystal turquoise waters and tranquil sea breezes',
      icon: '🤿'
    },
    tags: ['Overwater Bungalows', 'Manta Ray Snorkeling', 'Coral Atolls', 'Barefoot Luxury', 'Bioluminescent Beach'],
    smartTip: 'For the most serene manta ray sightings, plan your trip to Baa Atoll’s UNESCO Biosphere Reserve during the southwest monsoon (June to November).',
    nearbyAttractionIds: ['bali-indonesia', 'zanzibar-tanzania'],
    alternativeIds: ['zanzibar-tanzania', 'phuket-thailand'],
    hourlyCrowd: [
      { hour: 8, label: '8 AM', level: 'low', percentage: 12 },
      { hour: 12, label: '12 PM', level: 'low', percentage: 28 },
      { hour: 17, label: '5 PM', level: 'low', percentage: 22 }
    ],
    hotels: [
      {
        id: 'h-mald-1',
        name: 'Soneva Fushi / Soneva Jani',
        rating: 5.0,
        pricePerNight: 95000,
        distance: 'Noonu Atoll Lagoon',
        image: 'https://images.unsplash.com/photo-1540202404-a2f29016b523?auto=format&fit=crop&w=400&q=80',
        tag: 'Water Slide Overwater Villas'
      }
    ],
    restaurants: [
      {
        id: 'r-mald-1',
        name: 'Ithaa Undersea Restaurant',
        cuisine: 'Fine Dining 5 Meters Below Ocean Surface',
        rating: 4.9,
        priceRange: '$320 - $550 per person',
        distance: 'Conrad Maldives Rangali Island',
        specialty: 'Caviar and reef lobster with 180-degree panoramic coral views'
      }
    ]
  },
  {
    id: 'seoul-south-korea',
    name: 'Seoul & Gyeongbokgung Palace',
    city: 'Seoul',
    state: 'Seoul Capital Area',
    country: 'South Korea',
    continent: 'Asia',
    flagEmoji: '🇰🇷',
    category: 'City & Culture',
    rating: 4.9,
    reviewsCount: 315000,
    description: 'Dynamic capital uniting Joseon Dynasty royal palaces, K-Wave fashion, and 24-hour gourmet street markets.',
    longDescription: 'Seoul is an electrifying fusion of royal tradition and high-tech trendsetting. Tour Gyeongbokgung Palace dressed in traditional Hanbok silk attire, wander the historic tile-roofed Bukchon Hanok Village, ascend N Seoul Tower, and savor Korean BBQ and sizzling tteokbokki in Myeongdong.',
    heroImage: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1546874177-9e664107314e?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 37.5796,
    lng: 126.9770,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 66,
    bestTimeToVisit: 'September to November (Autumn foliage) & April to May (Spring)',
    peakVisitingHours: '11:00 AM - 03:30 PM (Palace Royal Guard Changing Ceremonies at 10 AM & 2 PM)',
    lessCrowdedTimings: '09:00 AM - 10:15 AM (Morning quiet in inner palace courtyards)',
    entryFee: 'KRW 3,000 (~$2.30 USD) / Free admission if wearing Hanbok',
    timings: '09:00 AM - 06:00 PM (Closed Tuesdays)',
    estimatedVisitDuration: '2 - 3.5 hours',
    suggestedTransport: 'Seoul Subway Line 3 to Gyeongbokgung Station (Exit 5) / Line 5 to Gwanghwamun Station',
    weather: {
      temp: 20,
      condition: 'Crisp pleasant air and sunny royal courtyards',
      icon: '🏯'
    },
    tags: ['Joseon Palace', 'Hanbok Experience', 'K-Culture & K-Pop', 'Street Food Markets', 'Bukchon Hanok'],
    smartTip: 'Rent a traditional Korean Hanbok from the shops outside Gwanghwamun Gate — wearing Hanbok grants you 100% free VIP entry into all 5 royal palaces in Seoul!',
    nearbyAttractionIds: ['tokyo-japan'],
    alternativeIds: ['tokyo-japan', 'kyoto-japan'],
    hourlyCrowd: [
      { hour: 9, label: '9 AM', level: 'low', percentage: 26 },
      { hour: 11, label: '11 AM', level: 'moderate', percentage: 70 },
      { hour: 14, label: '2 PM', level: 'high', percentage: 84, isPeak: true },
      { hour: 16, label: '4 PM', level: 'moderate', percentage: 60 }
    ],
    hotels: [
      {
        id: 'h-seoul-1',
        name: 'Four Seasons Hotel Seoul',
        rating: 4.9,
        pricePerNight: 35000,
        distance: 'Gwanghwamun Plaza, 5 mins walk to palace',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Royal View Luxury'
      }
    ],
    restaurants: [
      {
        id: 'r-seoul-1',
        name: 'Tosokchon Samgyetang',
        cuisine: 'Traditional Korean Ginseng Chicken Broth',
        rating: 4.8,
        priceRange: 'KRW 18,000 - KRW 30,000',
        distance: 'Jahadong-gil near Gyeongbokgung',
        specialty: 'Whole young chicken stuffed with sticky rice, 4-year ginseng, and chestnuts'
      }
    ]
  },

  // ==========================================
  // 🇪🇺 EUROPE
  // ==========================================
  {
    id: 'paris-france',
    name: 'Paris & Eiffel Tower',
    city: 'Paris',
    state: 'Île-de-France',
    country: 'France',
    continent: 'Europe',
    flagEmoji: '🇫🇷',
    category: 'Iconic Wonders',
    rating: 4.9,
    reviewsCount: 520000,
    description: 'The City of Light showcasing the iron marvel of the Eiffel Tower, the Louvre, and romantic Seine boulevards.',
    longDescription: 'Paris captures hearts worldwide with artistic elegance, haute cuisine, and iconic architecture. Climb the Eiffel Tower for panoramic Parisian views, admire the Mona Lisa in the Louvre, stroll through Montmartre, and cruise the Seine River at twilight.',
    heroImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 48.8584,
    lng: 2.2945,
    currentCrowdLevel: 'high',
    currentCrowdScore: 92,
    bestTimeToVisit: 'April to June & September to November (Mild weather and golden foliage)',
    peakVisitingHours: '11:00 AM - 06:30 PM (Long security queues)',
    lessCrowdedTimings: '08:45 AM (First elevator ascent) & 10:00 PM (Sparkling night lights)',
    entryFee: '€18.80 (Stairs to 2nd floor) / €29.40 (Top Summit Lift)',
    timings: '09:00 AM - 11:45 PM Daily',
    estimatedVisitDuration: '2.5 - 4 hours',
    suggestedTransport: 'Paris Metro Line 6 to Bir-Hakeim / Line 9 to Trocadéro / RER C to Champ de Mars',
    weather: {
      temp: 18,
      condition: 'Pleasant spring breeze along the Seine',
      icon: '🥖'
    },
    tags: ['Eiffel Tower', 'Louvre Museum', 'Seine River Cruise', 'Montmartre', 'French Bakery'],
    smartTip: 'For the most iconic photos without crowds, head across the river to the Place du Trocadéro terrace at 06:30 AM sunrise.',
    nearbyAttractionIds: ['london-uk', 'amsterdam-netherlands'],
    alternativeIds: ['rome-italy', 'london-uk'],
    hourlyCrowd: [
      { hour: 9, label: '9 AM', level: 'moderate', percentage: 45 },
      { hour: 12, label: '12 PM', level: 'high', percentage: 90, isPeak: true },
      { hour: 15, label: '3 PM', level: 'high', percentage: 96, isPeak: true },
      { hour: 19, label: '7 PM', level: 'high', percentage: 88 },
      { hour: 22, label: '10 PM', level: 'moderate', percentage: 65 }
    ],
    hotels: [
      {
        id: 'h-paris-1',
        name: 'Shangri-La Paris',
        rating: 4.9,
        pricePerNight: 68000,
        distance: 'Direct unobstructed Eiffel views across the Seine',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Palace Luxury'
      }
    ],
    restaurants: [
      {
        id: 'r-paris-1',
        name: 'Le Jules Verne (Inside Eiffel Tower)',
        cuisine: 'Contemporary French Haute Gastronomy',
        rating: 4.9,
        priceRange: '€160 - €275',
        distance: '2nd Floor, Eiffel Tower',
        specialty: 'Michelin-starred dining suspended above Paris'
      }
    ]
  },
  {
    id: 'rome-italy',
    name: 'Rome & The Colosseum',
    city: 'Rome',
    state: 'Lazio',
    country: 'Italy',
    continent: 'Europe',
    flagEmoji: '🇮🇹',
    category: 'Historical Places',
    rating: 4.9,
    reviewsCount: 480000,
    description: 'The Eternal City with the ancient gladiatorial Colosseum, Roman Forum, and Vatican wonders.',
    longDescription: 'Rome is a living open-air museum where millennia of imperial history meet vibrant Italian piazzas. Walk the ancient stone arena of the Colosseum, toss a coin in Trevi Fountain, admire the dome of the Pantheon, and explore St. Peter’s Basilica in Vatican City.',
    heroImage: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 41.8902,
    lng: 12.4922,
    currentCrowdLevel: 'high',
    currentCrowdScore: 90,
    bestTimeToVisit: 'April to May & September to October',
    peakVisitingHours: '10:30 AM - 04:00 PM (Long queue lines under midday sun)',
    lessCrowdedTimings: '08:30 AM (Opening slot) & Late afternoon 05:00 PM',
    entryFee: '€18 (Combined Colosseum, Roman Forum & Palatine Hill ticket)',
    timings: '08:30 AM to 1 hour before sunset',
    estimatedVisitDuration: '3 - 4 hours',
    suggestedTransport: 'Rome Metro Line B to Colosseo Station',
    weather: {
      temp: 23,
      condition: 'Warm Mediterranean sun over Roman stones',
      icon: '🏛️'
    },
    tags: ['Colosseum', 'Roman Forum', 'Trevi Fountain', 'Vatican City', 'Italian Gelato'],
    smartTip: 'Enter via the Palatine Hill entrance on Via di San Gregorio where the ticket queue is usually half as long as the main Colosseum entrance.',
    nearbyAttractionIds: ['venice-italy', 'paris-france'],
    alternativeIds: ['venice-italy', 'barcelona-spain'],
    hourlyCrowd: [
      { hour: 8, label: '8 AM', level: 'low', percentage: 25 },
      { hour: 11, label: '11 AM', level: 'high', percentage: 92, isPeak: true },
      { hour: 14, label: '2 PM', level: 'high', percentage: 94, isPeak: true },
      { hour: 17, label: '5 PM', level: 'moderate', percentage: 60 }
    ],
    hotels: [
      {
        id: 'h-rome-1',
        name: 'Hotel Palazzo Manfredi',
        rating: 4.9,
        pricePerNight: 52000,
        distance: 'Direct window view of the Colosseum',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Historic Imperial View'
      }
    ],
    restaurants: [
      {
        id: 'r-rome-1',
        name: 'Trattoria Da Enzo al 29',
        cuisine: 'Authentic Roman Pasta',
        rating: 4.8,
        priceRange: '€20 - €40',
        distance: 'Trastevere',
        specialty: 'Handmade Carbonara with crispy guanciale & Cacio e Pepe'
      }
    ]
  },
  {
    id: 'venice-italy',
    name: 'Venice & Grand Canal Gondolas',
    city: 'Venice',
    state: 'Veneto',
    country: 'Italy',
    continent: 'Europe',
    flagEmoji: '🇮🇹',
    category: 'Historical Places',
    rating: 4.8,
    reviewsCount: 390000,
    description: 'Floating Renaissance masterpiece of romantic waterways, Rialto arches, and St. Mark’s Basilica.',
    longDescription: 'Venice is a car-free aquatic wonderland built across 118 small islands. Glide down the Grand Canal in a traditional black wooden gondola, stand in the majestic Piazza San Marco, traverse the marble Rialto Bridge, and explore the rainbow-colored fisherman houses of Burano.',
    heroImage: 'https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1520175480921-4edfa2983e0f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1498307833015-e7b400441eb8?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 45.4387,
    lng: 12.3271,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 78,
    bestTimeToVisit: 'April to May & September to November',
    peakVisitingHours: '10:30 AM - 04:30 PM (Day tripper crowd around St. Mark’s Square)',
    lessCrowdedTimings: '07:00 AM - 09:00 AM & late evening canal walks after 08:30 PM',
    entryFee: '€5 Day-tripper entry access fee during peak spring/summer weekends',
    timings: 'City open 24/7 (Vaporetto water buses operate 24/7)',
    estimatedVisitDuration: '2 - 4 Days',
    suggestedTransport: 'Vaporetto ACTV Water Bus Line 1 / Line 2 down the Grand Canal',
    weather: {
      temp: 20,
      condition: 'Soft canal breezes and sparkling reflections',
      icon: '🛶'
    },
    tags: ['Grand Canal', 'Gondola Ride', 'St. Mark’s Square', 'Rialto Bridge', 'Murano Glass'],
    smartTip: 'Explore the quiet Cannaregio and Dorsoduro neighborhoods in the early evening to experience authentic Venetian bacari (wine bars) far from the tourist rush.',
    nearbyAttractionIds: ['rome-italy', 'switzerland-alps'],
    alternativeIds: ['amsterdam-netherlands', 'rome-italy'],
    hourlyCrowd: [
      { hour: 7, label: '7 AM', level: 'low', percentage: 18 },
      { hour: 11, label: '11 AM', level: 'high', percentage: 86, isPeak: true },
      { hour: 15, label: '3 PM', level: 'high', percentage: 90, isPeak: true },
      { hour: 19, label: '7 PM', level: 'moderate', percentage: 55 },
      { hour: 21, label: '9 PM', level: 'low', percentage: 32 }
    ],
    hotels: [
      {
        id: 'h-venice-1',
        name: 'The Gritti Palace, a Luxury Collection Hotel',
        rating: 4.9,
        pricePerNight: 72000,
        distance: 'Directly on the Grand Canal',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Aristocratic Venetian Palace'
      }
    ],
    restaurants: [
      {
        id: 'r-venice-1',
        name: 'Osteria alle Testiere',
        cuisine: 'Fresh Venetian Seafood Catch',
        rating: 4.9,
        priceRange: '€60 - €110',
        distance: 'Castello 5801',
        specialty: 'Spider crab pasta & grilled razor clams from the lagoon'
      }
    ]
  },
  {
    id: 'switzerland-alps',
    name: 'Switzerland (Interlaken & Swiss Alps)',
    city: 'Interlaken / Zermatt',
    state: 'Bernese Oberland & Valais',
    country: 'Switzerland',
    continent: 'Europe',
    flagEmoji: '🇨🇭',
    category: 'Hills',
    rating: 4.9,
    reviewsCount: 330000,
    description: 'Majestic snow-capped alpine peaks, Jungfraujoch Top of Europe, and turquoise glacial lakes.',
    longDescription: 'Switzerland delivers breathtaking natural grandeur. Ascend by cogwheel train to Jungfraujoch (3,454m), gaze at the Matterhorn in Zermatt, cruise on Lake Thun and Lake Brienz, and hike through flower-filled valleys in Lauterbrunnen with 72 roaring waterfalls.',
    heroImage: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 46.6863,
    lng: 7.8632,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 58,
    bestTimeToVisit: 'June to September (Hiking & Lakes) / December to March (Skiing & Snow)',
    peakVisitingHours: '10:30 AM - 02:30 PM on Jungfraujoch summit',
    lessCrowdedTimings: '07:30 AM (First morning Eiger Express cableway departures)',
    entryFee: 'CHF 160 - CHF 220 (Jungfraujoch return ticket / Swiss Travel Pass discounts apply)',
    timings: 'Mountain trains run 07:00 AM - 06:30 PM',
    estimatedVisitDuration: '3 - 6 Days',
    suggestedTransport: 'Swiss Federal Railways (SBB) & Eiger Express tri-cable gondola',
    weather: {
      temp: 14,
      condition: 'Fresh crisp alpine air and snow-dusted summits',
      icon: '🏔️'
    },
    tags: ['Swiss Alps', 'Jungfraujoch', 'Matterhorn', 'Lauterbrunnen Waterfalls', 'Glacial Lakes'],
    smartTip: 'Get a Swiss Travel Pass for unlimited rides on Swiss trains, panoramic lake steamers, and free access to over 500 museums across the country.',
    nearbyAttractionIds: ['paris-france', 'venice-italy'],
    alternativeIds: ['manali-solang'],
    hourlyCrowd: [
      { hour: 8, label: '8 AM', level: 'low', percentage: 22 },
      { hour: 11, label: '11 AM', level: 'moderate', percentage: 68 },
      { hour: 13, label: '1 PM', level: 'high', percentage: 80, isPeak: true },
      { hour: 16, label: '4 PM', level: 'low', percentage: 35 }
    ],
    hotels: [
      {
        id: 'h-swiss-1',
        name: 'Victoria-Jungfrau Grand Hotel & Spa',
        rating: 4.9,
        pricePerNight: 58000,
        distance: 'Central Interlaken facing the Jungfrau massif',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Grand Alpine Luxury'
      }
    ],
    restaurants: [
      {
        id: 'r-swiss-1',
        name: 'Restaurant Taverne',
        cuisine: 'Authentic Swiss Fondue & Raclette',
        rating: 4.8,
        priceRange: 'CHF 35 - CHF 70',
        distance: 'Interlaken',
        specialty: 'Traditional Gruyère & Emmental cheese fondue with crusty rustic bread'
      }
    ]
  },
  {
    id: 'london-uk',
    name: 'London & Big Ben',
    city: 'London',
    state: 'Greater London',
    country: 'United Kingdom',
    continent: 'Europe',
    flagEmoji: '🇬🇧',
    category: 'City & Culture',
    rating: 4.8,
    reviewsCount: 460000,
    description: 'Iconic world capital of Westminster, Big Ben, Tower Bridge, red double-deckers, and royal palaces.',
    longDescription: 'London blends regal heritage with cutting-edge theater and global gastronomy. Listen to the chimes of the restored Big Ben clocktower, tour the Tower of London to see the Crown Jewels, ride the London Eye, and explore the British Museum.',
    heroImage: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 51.5007,
    lng: -0.1246,
    currentCrowdLevel: 'high',
    currentCrowdScore: 86,
    bestTimeToVisit: 'May to September (Warm summer days and open-air rooftop culture)',
    peakVisitingHours: '11:00 AM - 05:00 PM (Westminster Bridge & Covent Garden)',
    lessCrowdedTimings: '07:00 AM - 09:00 AM (Quiet Westminster morning walks)',
    entryFee: 'Free (Big Ben exterior & British Museum) / £34 London Eye ticket',
    timings: '24/7 Open city attractions',
    estimatedVisitDuration: '3 - 5 Days',
    suggestedTransport: 'London Underground (Tube) to Westminster Station (Jubilee / District / Circle lines)',
    weather: {
      temp: 17,
      condition: 'Mild breeze along the River Thames',
      icon: '💂‍♂️'
    },
    tags: ['Big Ben', 'Tower Bridge', 'Buckingham Palace', 'British Museum', 'London Eye'],
    smartTip: 'Walk across Westminster Bridge toward St. Thomas Hospital at sunset for unobstructed photos of the Houses of Parliament and Big Ben reflecting in the Thames.',
    nearbyAttractionIds: ['paris-france', 'amsterdam-netherlands'],
    alternativeIds: ['paris-france'],
    hourlyCrowd: [
      { hour: 8, label: '8 AM', level: 'low', percentage: 30 },
      { hour: 12, label: '12 PM', level: 'high', percentage: 88, isPeak: true },
      { hour: 15, label: '3 PM', level: 'high', percentage: 92, isPeak: true },
      { hour: 19, label: '7 PM', level: 'moderate', percentage: 65 }
    ],
    hotels: [
      {
        id: 'h-london-1',
        name: 'The Savoy London',
        rating: 4.9,
        pricePerNight: 62000,
        distance: 'The Strand overlooking the River Thames',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Legendary British Glamour'
      }
    ],
    restaurants: [
      {
        id: 'r-london-1',
        name: 'Dishoom Covent Garden',
        cuisine: 'Bombay Irani Cafe & British-Indian Comfort Food',
        rating: 4.9,
        priceRange: '£25 - £45',
        distance: 'Covent Garden',
        specialty: 'House Black Daal (simmered for 24 hours) & Bacon Naan Roll'
      }
    ]
  },
  {
    id: 'barcelona-spain',
    name: 'Barcelona & Sagrada Família',
    city: 'Barcelona',
    state: 'Catalonia',
    country: 'Spain',
    continent: 'Europe',
    flagEmoji: '🇪🇸',
    category: 'Historical Places',
    rating: 4.9,
    reviewsCount: 440000,
    description: 'Antoni Gaudí’s architectural wonderland of towering kaleidoscopic stained-glass basilicas and Gothic alleys.',
    longDescription: 'Barcelona is a sun-drenched Mediterranean cultural jewel. Stand in awe beneath the tree-like stone columns and dazzling rainbow stained glass of the Sagrada Família, wander mosaic-covered Park Güell, and stroll down lively La Rambla.',
    heroImage: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511527661048-7fe73d85e9a4?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 41.4036,
    lng: 2.1744,
    currentCrowdLevel: 'high',
    currentCrowdScore: 87,
    bestTimeToVisit: 'May to June & September to October (Warm sunny weather and beach festivals)',
    peakVisitingHours: '10:30 AM - 04:30 PM (Sold-out timed entrance slots)',
    lessCrowdedTimings: '09:00 AM (First entry slot) & 06:00 PM (Golden hour stained glass light)',
    entryFee: '€26 (Standard entry) / €36 (Includes Tower climb)',
    timings: '09:00 AM - 08:00 PM (Summer) / 09:00 AM - 06:00 PM (Winter)',
    estimatedVisitDuration: '2 - 3.5 hours',
    suggestedTransport: 'Barcelona Metro L2 / L5 to Sagrada Família Station',
    weather: {
      temp: 24,
      condition: 'Sunny Mediterranean skies and gentle sea breeze',
      icon: '🎨'
    },
    tags: ['Sagrada Família', 'Gaudí Architecture', 'Park Güell', 'Gothic Quarter', 'Tapas & Sangria'],
    smartTip: 'Visit between 04:30 PM and 06:00 PM when the western sun streams through the red, orange, and golden stained-glass windows, turning the entire basilica interior into a fiery cathedral.',
    nearbyAttractionIds: ['paris-france', 'rome-italy'],
    alternativeIds: ['rome-italy', 'paris-france'],
    hourlyCrowd: [
      { hour: 9, label: '9 AM', level: 'moderate', percentage: 40 },
      { hour: 12, label: '12 PM', level: 'high', percentage: 90, isPeak: true },
      { hour: 15, label: '3 PM', level: 'high', percentage: 94, isPeak: true },
      { hour: 18, label: '6 PM', level: 'moderate', percentage: 65 }
    ],
    hotels: [
      {
        id: 'h-bcn-1',
        name: 'W Barcelona (The Sail)',
        rating: 4.8,
        pricePerNight: 38000,
        distance: 'Directly on Barceloneta Beach',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Mediterranean Beachfront Glam'
      }
    ],
    restaurants: [
      {
        id: 'r-bcn-1',
        name: 'El Xampanyet',
        cuisine: 'Traditional Catalan Tapas & Sparkling Cava',
        rating: 4.8,
        priceRange: '€20 - €40',
        distance: 'El Born',
        specialty: 'House sparkling wine with cured Iberian ham and Cantabrian anchovies'
      }
    ]
  },
  {
    id: 'amsterdam-netherlands',
    name: 'Amsterdam & UNESCO Canals',
    city: 'Amsterdam',
    state: 'North Holland',
    country: 'Netherlands',
    continent: 'Europe',
    flagEmoji: '🇳🇱',
    category: 'City & Culture',
    rating: 4.8,
    reviewsCount: 350000,
    description: 'Charming historic 17th-century canal belt, vibrant tulip markets, world-class art, and cycling culture.',
    longDescription: 'Amsterdam is famous for picturesque brick townhouse canals, world-renowned museums, and laidback cycling lanes. Cruise along the UNESCO-listed Herengracht and Prinsengracht canals, admire masterpieces in the Rijksmuseum and Van Gogh Museum, and explore the boutique Jordaan district.',
    heroImage: 'https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1459679749680-18eb1eb37418?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 52.3676,
    lng: 4.9041,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 68,
    bestTimeToVisit: 'April to May (Tulip bloom at Keukenhof) & June to August',
    peakVisitingHours: '11:00 AM - 04:30 PM (Museumplein & Red Light District)',
    lessCrowdedTimings: '07:30 AM - 09:30 AM (Peaceful morning bike rides along misty canals)',
    entryFee: '€22.50 (Rijksmuseum) / €20 (Canal cruise ticket)',
    timings: 'City open 24/7',
    estimatedVisitDuration: '2 - 4 Days',
    suggestedTransport: 'GVB Amsterdam Tram Line 2 / 12 or rental Dutch city bicycle',
    weather: {
      temp: 18,
      condition: 'Crisp canal breeze with sunny intervals',
      icon: '🚲'
    },
    tags: ['UNESCO Canals', 'Rijksmuseum', 'Van Gogh', 'Jordaan Alleys', 'Tulip Markets'],
    smartTip: 'Book the Van Gogh Museum and Anne Frank House tickets at least 6 weeks in advance — they sell out completely every single day.',
    nearbyAttractionIds: ['london-uk', 'paris-france'],
    alternativeIds: ['venice-italy', 'london-uk'],
    hourlyCrowd: [
      { hour: 8, label: '8 AM', level: 'low', percentage: 22 },
      { hour: 12, label: '12 PM', level: 'moderate', percentage: 70 },
      { hour: 15, label: '3 PM', level: 'high', percentage: 86, isPeak: true },
      { hour: 19, label: '7 PM', level: 'moderate', percentage: 60 }
    ],
    hotels: [
      {
        id: 'h-ams-1',
        name: 'Conservatorium Hotel',
        rating: 4.9,
        pricePerNight: 48000,
        distance: 'Museumplein heart',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Architectural Heritage Luxury'
      }
    ],
    restaurants: [
      {
        id: 'r-ams-1',
        name: 'Cafe de Klos',
        cuisine: 'Dutch Grills & Artisanal Beers',
        rating: 4.8,
        priceRange: '€25 - €50',
        distance: 'Kerkstraat',
        specialty: 'Famous slow-smoked pork spare ribs and Dutch smoked sausages'
      }
    ]
  },
  {
    id: 'santorini-greece',
    name: 'Santorini & Oia Sunset',
    city: 'Oia & Fira',
    state: 'Cyclades Islands',
    country: 'Greece',
    continent: 'Europe',
    flagEmoji: '🇬🇷',
    category: 'Beaches',
    rating: 4.9,
    reviewsCount: 375000,
    description: 'Iconic volcanic Aegean caldera of whitewashed cliffside cubist villas, cobalt blue domes, and fiery sunsets.',
    longDescription: 'Santorini is the crown jewel of the Greek Cyclades. Perched high on volcanic caldera cliffs 300 meters above the cobalt-blue Aegean Sea, wander the marble footpaths of Oia, photograph the three blue domes, swim at Red Beach, and watch the legendary sunset cast a golden glow across whitewashed windmills.',
    heroImage: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 36.4618,
    lng: 25.3753,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 74,
    bestTimeToVisit: 'April to June & September to October (Warm Aegean waters with half the summer crowds)',
    peakVisitingHours: '06:00 PM - 08:30 PM (Oia Byzantine Castle sunset viewpoint bottleneck)',
    lessCrowdedTimings: '06:30 AM - 09:00 AM (Golden morning light on empty whitewashed alleys)',
    entryFee: 'Free (Island and village footpaths)',
    timings: '24/7 Open',
    estimatedVisitDuration: '3 - 5 Days',
    suggestedTransport: 'KTEL Santorini local bus / Quad ATV hire / Catamaran ferry from Athens Piraeus',
    weather: {
      temp: 26,
      condition: 'Brilliant Aegean sunshine and crisp sea breeze',
      icon: '🏛️'
    },
    tags: ['Oia Sunset', 'Blue Domes', 'Volcanic Caldera', 'Whitewashed Villages', 'Greek Wine'],
    smartTip: 'Skip the overcrowded Oia Castle sunset crowd and hike the Fira-to-Oia cliffside trail or take a sunset catamaran cruise to watch the sun sink into the sea from the water with Greek appetizers.',
    nearbyAttractionIds: ['rome-italy', 'cairo-egypt'],
    alternativeIds: ['maldives-islands'],
    hourlyCrowd: [
      { hour: 7, label: '7 AM', level: 'low', percentage: 15 },
      { hour: 11, label: '11 AM', level: 'moderate', percentage: 55 },
      { hour: 15, label: '3 PM', level: 'moderate', percentage: 65 },
      { hour: 19, label: '7 PM', level: 'high', percentage: 96, isPeak: true },
      { hour: 21, label: '9 PM', level: 'low', percentage: 38 }
    ],
    hotels: [
      {
        id: 'h-sant-1',
        name: 'Canaves Oia Suites',
        rating: 4.9,
        pricePerNight: 65000,
        distance: 'Carved into the Oia cliffside caldera',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Caldera Infinity Pool Cave Suites'
      }
    ],
    restaurants: [
      {
        id: 'r-sant-1',
        name: 'Ammoudi Fish Tavern',
        cuisine: 'Fresh Greek Seafood & Meze',
        rating: 4.8,
        priceRange: '€40 - €85',
        distance: 'Ammoudi Bay, below Oia cliff',
        specialty: 'Sun-dried grilled octopus and fresh Aegean lobster pasta right by the water'
      }
    ]
  },

  // ==========================================
  // 🌎 AMERICAS
  // ==========================================
  {
    id: 'new-york-city',
    name: 'New York City & Times Square',
    city: 'New York City',
    state: 'New York',
    country: 'USA',
    continent: 'Americas',
    flagEmoji: '🇺🇸',
    category: 'City & Culture',
    rating: 4.9,
    reviewsCount: 650000,
    description: 'The City That Never Sleeps: Times Square neon, Central Park, Broadway theaters, and Empire State skyline.',
    longDescription: 'New York City is the world’s most iconic metropolis. Gaze at soaring art-deco skyscrapers from Top of the Rock or Summit One Vanderbilt, stroll through tree-lined Central Park, catch a Broadway musical, cross the Brooklyn Bridge on foot, and take the ferry to the Statue of Liberty.',
    heroImage: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506146332389-18140dc7b2fb?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 40.7580,
    lng: -73.9855,
    currentCrowdLevel: 'high',
    currentCrowdScore: 94,
    bestTimeToVisit: 'September to November (Crisp autumn foliage) & December (Holiday lights)',
    peakVisitingHours: '12:00 PM - 11:30 PM (Massive pedestrian energy in Times Square)',
    lessCrowdedTimings: '06:00 AM - 08:30 AM (Central Park & empty Brooklyn Bridge)',
    entryFee: 'Free (Times Square & Central Park) / $44 Summit One Vanderbilt ticket',
    timings: '24/7 Open',
    estimatedVisitDuration: '4 - 7 Days',
    suggestedTransport: 'MTA NYC Subway Lines N, Q, R, W, 1, 2, 3, 7 to Times Sq - 42nd St',
    weather: {
      temp: 22,
      condition: 'Energetic city buzz with clear skyline views',
      icon: '🗽'
    },
    tags: ['Times Square', 'Central Park', 'Broadway', 'Brooklyn Bridge', 'Empire State'],
    smartTip: 'Walk the Brooklyn Bridge from Brooklyn towards Manhattan at 06:45 AM sunrise for unobstructed views of the rising sun hitting the Lower Manhattan financial skyline.',
    nearbyAttractionIds: ['toronto-canada', 'los-angeles-usa'],
    alternativeIds: ['london-uk', 'tokyo-japan'],
    hourlyCrowd: [
      { hour: 8, label: '8 AM', level: 'moderate', percentage: 45 },
      { hour: 12, label: '12 PM', level: 'high', percentage: 88 },
      { hour: 16, label: '4 PM', level: 'high', percentage: 94, isPeak: true },
      { hour: 20, label: '8 PM', level: 'high', percentage: 98, isPeak: true },
      { hour: 23, label: '11 PM', level: 'high', percentage: 80 }
    ],
    hotels: [
      {
        id: 'h-nyc-1',
        name: 'The Plaza Hotel NYC',
        rating: 4.8,
        pricePerNight: 55000,
        distance: '5th Avenue at Central Park South',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Legendary NYC Landmark'
      }
    ],
    restaurants: [
      {
        id: 'r-nyc-1',
        name: 'Katz’s Delicatessen',
        cuisine: 'Iconic New York Jewish Deli',
        rating: 4.8,
        priceRange: '$25 - $40',
        distance: '205 E Houston St',
        specialty: 'Hand-carved legendary pastrami on rye with sour pickles'
      }
    ]
  },
  {
    id: 'los-angeles-usa',
    name: 'Los Angeles & Hollywood',
    city: 'Los Angeles',
    state: 'California',
    country: 'USA',
    continent: 'Americas',
    flagEmoji: '🇺🇸',
    category: 'City & Culture',
    rating: 4.8,
    reviewsCount: 420000,
    description: 'The Entertainment Capital of the world with the Hollywood Sign, Santa Monica Pier, and Pacific sunsets.',
    longDescription: 'Los Angeles is the vibrant heart of the global film and creative industry. Hike to the Hollywood Sign, look through telescopes at Griffith Observatory overlooking the sparkling LA basin, stroll the Hollywood Walk of Fame, and ride the solar Ferris wheel at Santa Monica Pier.',
    heroImage: 'https://images.unsplash.com/photo-1580655653885-65763b2597d0?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1534190760961-74e8c1c5c3da?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 34.1341,
    lng: -118.3215,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 72,
    bestTimeToVisit: 'March to May & September to November (Sunny 25°C weather without summer haze)',
    peakVisitingHours: '01:00 PM - 06:30 PM (Hollywood Blvd & Santa Monica Pier)',
    lessCrowdedTimings: '07:00 AM - 09:30 AM (Griffith Park hiking trails)',
    entryFee: 'Free (Hollywood Sign & Griffith Observatory Grounds)',
    timings: '24/7 Open',
    estimatedVisitDuration: '3 - 6 Days',
    suggestedTransport: 'Rental Car / Metro B Line (Red) to Hollywood / Highland',
    weather: {
      temp: 26,
      condition: 'Sunny California golden light and Pacific breeze',
      icon: '🎬'
    },
    tags: ['Hollywood Sign', 'Santa Monica Pier', 'Griffith Observatory', 'Beverly Hills', 'Venice Beach'],
    smartTip: 'Arrive at Griffith Observatory by 05:00 PM on a weekday to catch golden hour over the Hollywood Hills and watch the Los Angeles city grid illuminate after sunset.',
    nearbyAttractionIds: ['las-vegas-usa', 'new-york-city'],
    alternativeIds: ['las-vegas-usa'],
    hourlyCrowd: [
      { hour: 8, label: '8 AM', level: 'low', percentage: 28 },
      { hour: 12, label: '12 PM', level: 'moderate', percentage: 65 },
      { hour: 16, label: '4 PM', level: 'high', percentage: 88, isPeak: true },
      { hour: 19, label: '7 PM', level: 'high', percentage: 82 }
    ],
    hotels: [
      {
        id: 'h-la-1',
        name: 'The Beverly Hills Hotel',
        rating: 4.9,
        pricePerNight: 68000,
        distance: 'Sunset Boulevard, Beverly Hills',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'The Pink Palace Luxury'
      }
    ],
    restaurants: [
      {
        id: 'r-la-1',
        name: 'Gjelina (Abbot Kinney)',
        cuisine: 'California Farm-to-Table & Woodfired Pizza',
        rating: 4.8,
        priceRange: '$35 - $70',
        distance: 'Venice Beach',
        specialty: 'Wood-roasted vegetables and duck confit pizza'
      }
    ]
  },
  {
    id: 'las-vegas-usa',
    name: 'Las Vegas & The Strip',
    city: 'Las Vegas',
    state: 'Nevada',
    country: 'USA',
    continent: 'Americas',
    flagEmoji: '🇺🇸',
    category: 'City & Culture',
    rating: 4.8,
    reviewsCount: 510000,
    description: 'The Entertainment Capital of dazzling neon resorts, world-class Cirque du Soleil shows, and Bellagio fountains.',
    longDescription: 'Las Vegas rises out of the Mojave Desert as a dazzling spectacle of entertainment, architectural replicas, and celebrity-chef dining. Watch the Bellagio fountains dance to music, ride the High Roller observation wheel, explore Fremont Street, and take a day trip to the Grand Canyon.',
    heroImage: 'https://images.unsplash.com/photo-1581351123004-757df051db8e?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506146332389-18140dc7b2fb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 36.1147,
    lng: -115.1728,
    currentCrowdLevel: 'high',
    currentCrowdScore: 88,
    bestTimeToVisit: 'March to May & September to November',
    peakVisitingHours: '08:00 PM - 02:00 AM (Peak nightlife and fountain shows)',
    lessCrowdedTimings: '08:00 AM - 11:30 AM (Quiet poolside morning walks)',
    entryFee: 'Free (Strip & Bellagio Fountains show)',
    timings: '24/7 Open',
    estimatedVisitDuration: '3 - 5 Days',
    suggestedTransport: 'Las Vegas Monorail / The Deuce 24/7 Double-Decker Strip Bus',
    weather: {
      temp: 32,
      condition: 'Warm desert evening under millions of neon lights',
      icon: '🎰'
    },
    tags: ['The Strip', 'Bellagio Fountains', 'Cirque du Soleil', 'Grand Canyon Trips', 'High Roller'],
    smartTip: 'The Bellagio Fountain show runs every 15 minutes between 8:00 PM and midnight — stand near the center promenade rail 5 minutes before the quarter-hour for prime views.',
    nearbyAttractionIds: ['los-angeles-usa'],
    alternativeIds: ['los-angeles-usa'],
    hourlyCrowd: [
      { hour: 9, label: '9 AM', level: 'low', percentage: 25 },
      { hour: 14, label: '2 PM', level: 'moderate', percentage: 65 },
      { hour: 19, label: '7 PM', level: 'high', percentage: 92, isPeak: true },
      { hour: 22, label: '10 PM', level: 'high', percentage: 98, isPeak: true }
    ],
    hotels: [
      {
        id: 'h-vegas-1',
        name: 'Bellagio Resort & Casino',
        rating: 4.8,
        pricePerNight: 28000,
        distance: 'Center of Las Vegas Strip',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Fountain View Resort'
      }
    ],
    restaurants: [
      {
        id: 'r-vegas-1',
        name: 'Gordon Ramsay Hell’s Kitchen (Caesars Palace)',
        cuisine: 'Modern British & Steaks',
        rating: 4.8,
        priceRange: '$75 - $150',
        distance: 'Caesars Palace',
        specialty: 'Signature Beef Wellington & Sticky Toffee Pudding'
      }
    ]
  },
  {
    id: 'toronto-canada',
    name: 'Toronto & CN Tower',
    city: 'Toronto',
    state: 'Ontario',
    country: 'Canada',
    continent: 'Americas',
    flagEmoji: '🇨🇦',
    category: 'City & Culture',
    rating: 4.8,
    reviewsCount: 310000,
    description: 'Dynamic Canadian metropolis on Lake Ontario with the 553m CN Tower, Niagara Falls day trips, and multicultural food markets.',
    longDescription: 'Toronto is Canada’s cultural and economic powerhouse. Experience the glass-floor EdgeWalk at the 553-meter CN Tower, take a short ferry ride to the car-free Toronto Islands with postcard skyline views, explore historic St. Lawrence Market, and visit majestic Niagara Falls just 90 minutes away.',
    heroImage: 'https://images.unsplash.com/photo-1517090504586-fde19ea6066f?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517090504586-fde19ea6066f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1543872084-c7bd3822856f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 43.6426,
    lng: -79.3871,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 65,
    bestTimeToVisit: 'May to October (Warm pleasant lakeside weather & island ferry trips)',
    peakVisitingHours: '11:30 AM - 04:30 PM (CN Tower elevator lines)',
    lessCrowdedTimings: '09:00 AM - 10:30 AM & 06:30 PM sunset observation',
    entryFee: 'CAD 43 (CN Tower Main Observation Level)',
    timings: '09:00 AM - 09:00 PM Daily',
    estimatedVisitDuration: '2 - 3 hours',
    suggestedTransport: 'TTC Subway Line 1 to Union Station (connected via indoor SkyWalk)',
    weather: {
      temp: 21,
      condition: 'Clear blue skies over Lake Ontario',
      icon: '🍁'
    },
    tags: ['CN Tower', 'Niagara Falls Excursions', 'Toronto Islands', 'St. Lawrence Market', 'Ripley’s Aquarium'],
    smartTip: 'Take the Centre Island Ferry across to Toronto Island around 05:00 PM for the most breathtaking panoramic photo of the illuminated Toronto skyline reflecting in the water.',
    nearbyAttractionIds: ['new-york-city'],
    alternativeIds: ['new-york-city'],
    hourlyCrowd: [
      { hour: 9, label: '9 AM', level: 'low', percentage: 25 },
      { hour: 12, label: '12 PM', level: 'moderate', percentage: 68 },
      { hour: 15, label: '3 PM', level: 'high', percentage: 84, isPeak: true },
      { hour: 18, label: '6 PM', level: 'moderate', percentage: 55 }
    ],
    hotels: [
      {
        id: 'h-toronto-1',
        name: 'Fairmont Royal York',
        rating: 4.8,
        pricePerNight: 28000,
        distance: 'Front Street, across Union Station',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Historic Canadian Grand Hotel'
      }
    ],
    restaurants: [
      {
        id: 'r-toronto-1',
        name: '360 The Restaurant at the CN Tower',
        cuisine: 'Canadian Fine Dining & Ontario Wines',
        rating: 4.8,
        priceRange: 'CAD 85 - CAD 140',
        distance: 'Top of CN Tower',
        specialty: 'Revolving restaurant offering 360-degree views over Lake Ontario and GTA'
      }
    ]
  },
  {
    id: 'rio-de-janeiro',
    name: 'Rio de Janeiro & Christ the Redeemer',
    city: 'Rio de Janeiro',
    state: 'State of Rio de Janeiro',
    country: 'Brazil',
    continent: 'Americas',
    flagEmoji: '🇧🇷',
    category: 'Iconic Wonders',
    rating: 4.9,
    reviewsCount: 380000,
    description: 'Marvelous City of towering Corcovado mountains, golden Copacabana sands, and Sugarloaf cable cars.',
    longDescription: 'Rio de Janeiro is one of the world’s most naturally stunning harbor cities. Stand at the feet of the 38-meter Christ the Redeemer statue atop Corcovado mountain, take the glass cable car up Sugarloaf Mountain, dance to bossa nova on Ipanema beach, and hike through Tijuca National Park.',
    heroImage: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
    ],
    lat: -22.9519,
    lng: -43.2105,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 70,
    bestTimeToVisit: 'December to March (Carnival & Beach season) / May to October (Mild pleasant hiking)',
    peakVisitingHours: '10:30 AM - 03:00 PM (Corcovado train lines)',
    lessCrowdedTimings: '07:40 AM (First cogwheel train up Corcovado before fog & crowds)',
    entryFee: 'BRL 93 - BRL 122 (Includes Trem do Corcovado return cogwheel train & monument entry)',
    timings: '08:00 AM - 07:00 PM Daily',
    estimatedVisitDuration: '2.5 - 3.5 hours',
    suggestedTransport: 'Trem do Corcovado (historic electric cog railway from Cosme Velho)',
    weather: {
      temp: 28,
      condition: 'Tropical Atlantic sunshine and ocean breeze',
      icon: '🌴'
    },
    tags: ['Christ the Redeemer', 'Copacabana Beach', 'Sugarloaf Mountain', 'Ipanema', 'Samba & Carnival'],
    smartTip: 'Check the live Corcovado webcam before leaving your hotel; mountaintop clouds can roll in quickly. The 08:00 AM early train almost always offers the clearest view.',
    nearbyAttractionIds: ['cape-town-south-africa'],
    alternativeIds: ['cape-town-south-africa'],
    hourlyCrowd: [
      { hour: 8, label: '8 AM', level: 'low', percentage: 22 },
      { hour: 11, label: '11 AM', level: 'high', percentage: 88, isPeak: true },
      { hour: 14, label: '2 PM', level: 'high', percentage: 82 },
      { hour: 17, label: '5 PM', level: 'low', percentage: 38 }
    ],
    hotels: [
      {
        id: 'h-rio-1',
        name: 'Belmond Copacabana Palace',
        rating: 4.9,
        pricePerNight: 48000,
        distance: 'Direct beachfront, Copacabana',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Art Deco Hollywood Legend'
      }
    ],
    restaurants: [
      {
        id: 'r-rio-1',
        name: 'Churrascaria Palace',
        cuisine: 'Authentic Brazilian Rodizio Steakhouse',
        rating: 4.8,
        priceRange: 'BRL 180 - BRL 260',
        distance: 'Copacabana',
        specialty: 'Continuous charcoal grilled Picanha prime beef and Amazonian seafood'
      }
    ]
  },

  // ==========================================
  // 🌍 OTHER AMAZING DESTINATIONS
  // ==========================================
  {
    id: 'sydney-australia',
    name: 'Sydney & Opera House',
    city: 'Sydney',
    state: 'New South Wales',
    country: 'Australia',
    continent: 'Oceania',
    flagEmoji: '🇦🇺',
    category: 'Iconic Wonders',
    rating: 4.9,
    reviewsCount: 430000,
    description: 'Spectacular Pacific harbour city with the sail-roofed Opera House, Harbour Bridge, and Bondi Beach.',
    longDescription: 'Sydney is world-famous for its glistening natural harbour and coastal energy. Admire the architectural genius of Jørn Utzon’s Sydney Opera House, climb the Sydney Harbour Bridge for 360-degree harbour panoramas, take the Manly ferry, and catch ocean waves at Bondi Beach.',
    heroImage: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1528072164453-f4e8ef0d475a?auto=format&fit=crop&w=800&q=80'
    ],
    lat: -33.8568,
    lng: 151.2153,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 70,
    bestTimeToVisit: 'September to November (Spring) & December to March (Summer beaches)',
    peakVisitingHours: '11:00 AM - 05:30 PM (Circular Quay & Opera House forecourt)',
    lessCrowdedTimings: '07:00 AM - 09:00 AM (Early morning joggers and crisp harbour views)',
    entryFee: 'Free (Opera House forecourt) / AUD 43 (Inside Architectural Guided Tour)',
    timings: '09:00 AM - 05:00 PM Daily for tours',
    estimatedVisitDuration: '3 - 6 Days',
    suggestedTransport: 'Sydney Ferries or Train to Circular Quay Station (2 mins walk)',
    weather: {
      temp: 23,
      condition: 'Sunny Pacific skies with fresh salt ocean breeze',
      icon: '🦘'
    },
    tags: ['Sydney Opera House', 'Harbour Bridge Climb', 'Bondi Beach', 'Manly Ferry', 'Darling Harbour'],
    smartTip: 'Walk to Mrs Macquarie’s Chair in the Royal Botanic Garden around 05:30 PM for the iconic postcard angle framing both the Opera House and the Harbour Bridge together at sunset.',
    nearbyAttractionIds: ['melbourne-australia'],
    alternativeIds: ['melbourne-australia', 'singapore-marina'],
    hourlyCrowd: [
      { hour: 8, label: '8 AM', level: 'low', percentage: 24 },
      { hour: 12, label: '12 PM', level: 'moderate', percentage: 68 },
      { hour: 16, label: '4 PM', level: 'high', percentage: 88, isPeak: true },
      { hour: 19, label: '7 PM', level: 'moderate', percentage: 60 }
    ],
    hotels: [
      {
        id: 'h-syd-1',
        name: 'Park Hyatt Sydney',
        rating: 4.9,
        pricePerNight: 55000,
        distance: 'The Rocks, directly opposite Sydney Opera House',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Harbourfront Luxury'
      }
    ],
    restaurants: [
      {
        id: 'r-syd-1',
        name: 'Bennelong Restaurant (Inside Sydney Opera House)',
        cuisine: 'Modern Australian Fine Dining',
        rating: 4.9,
        priceRange: 'AUD 120 - AUD 210',
        distance: 'Inside Sydney Opera House',
        specialty: 'Red claw yabbies and roasted Moreton Bay bugs'
      }
    ]
  },
  {
    id: 'melbourne-australia',
    name: 'Melbourne & Great Ocean Road',
    city: 'Melbourne',
    state: 'Victoria',
    country: 'Australia',
    continent: 'Oceania',
    flagEmoji: '🇦🇺',
    category: 'City & Culture',
    rating: 4.8,
    reviewsCount: 340000,
    description: 'Australia’s cultural & coffee capital with iconic graffiti laneways, Victorian architecture, and the Twelve Apostles road trip.',
    longDescription: 'Melbourne is celebrated for artisanal coffee culture, hidden speakeasy bars, and dynamic arts. Wander through Hosier Lane’s street art murals, enjoy Flat Whites in Flinders Lane, ride the historic free City Circle tram, and embark on the epic Great Ocean Road coastal road trip to the Twelve Apostles limestone stacks.',
    heroImage: 'https://images.unsplash.com/photo-1514395462725-fb4566210144?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1545044846-351ba102b6d5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80'
    ],
    lat: -37.8136,
    lng: 144.9631,
    currentCrowdLevel: 'low',
    currentCrowdScore: 48,
    bestTimeToVisit: 'October to April (Warm weather and outdoor laneway dining)',
    peakVisitingHours: '12:00 PM - 03:30 PM (Flinders Street & Degraves cafe rush)',
    lessCrowdedTimings: '08:00 AM - 10:00 AM (Serene coffee tasting and photography)',
    entryFee: 'Free (Free Tram Zone in Melbourne CBD & Great Ocean Road access)',
    timings: '24/7 Open city attractions',
    estimatedVisitDuration: '3 - 5 Days',
    suggestedTransport: 'Free City Circle Tram (Route 35) & Great Ocean Road self-drive',
    weather: {
      temp: 20,
      condition: 'Pleasant cosmopolitan breeze and rich aroma of roasted coffee',
      icon: '☕'
    },
    tags: ['Coffee Capital', 'Great Ocean Road', 'Twelve Apostles', 'Laneway Art', 'St Kilda Beach'],
    smartTip: 'Take the Great Ocean Road drive early (depart Melbourne by 06:30 AM) to reach the Twelve Apostles before the midday tour buses arrive from the city.',
    nearbyAttractionIds: ['sydney-australia'],
    alternativeIds: ['sydney-australia'],
    hourlyCrowd: [
      { hour: 8, label: '8 AM', level: 'low', percentage: 20 },
      { hour: 12, label: '12 PM', level: 'moderate', percentage: 55 },
      { hour: 16, label: '4 PM', level: 'moderate', percentage: 65 },
      { hour: 19, label: '7 PM', level: 'low', percentage: 40 }
    ],
    hotels: [
      {
        id: 'h-melb-1',
        name: 'The Langham Melbourne',
        rating: 4.8,
        pricePerNight: 26000,
        distance: 'Southbank overlooking the Yarra River',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Yarra Riverfront Elegance'
      }
    ],
    restaurants: [
      {
        id: 'r-melb-1',
        name: 'Lune Croissanterie',
        cuisine: 'World-Renowned French Pastries & Artisanal Coffee',
        rating: 4.9,
        priceRange: 'AUD 12 - AUD 25',
        distance: 'Fitzroy / CBD',
        specialty: 'Space-age precision baked Twice-Baked Almond Croissant'
      }
    ]
  },
  {
    id: 'cape-town-south-africa',
    name: 'Cape Town & Table Mountain',
    city: 'Cape Town',
    state: 'Western Cape',
    country: 'South Africa',
    continent: 'Africa',
    flagEmoji: '🇿🇦',
    category: 'Nature',
    rating: 4.9,
    reviewsCount: 360000,
    description: 'Dramatic convergence of the Atlantic and Indian oceans, flat-topped Table Mountain, and Boulders Beach penguins.',
    longDescription: 'Cape Town is one of the world’s most breathtaking natural wonderlands. Ride the rotating cable car to the flat plateau of Table Mountain 1,086m above sea level, swim alongside African penguins at Boulders Beach in Simon’s Town, drive Chapman’s Peak, and explore the Cape of Good Hope.',
    heroImage: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
    ],
    lat: -33.9249,
    lng: 18.4241,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 62,
    bestTimeToVisit: 'November to April (Warm dry summer with crystal beach weather)',
    peakVisitingHours: '10:00 AM - 03:30 PM (Table Mountain Cableway queues)',
    lessCrowdedTimings: '08:00 AM (First cable car ascent) & 05:30 PM sunset slots',
    entryFee: 'ZAR 395 - ZAR 495 (Table Mountain Return Cable Car Ticket)',
    timings: '08:00 AM - 07:30 PM Daily (Weather permitting)',
    estimatedVisitDuration: '4 - 7 Days',
    suggestedTransport: 'Table Mountain Aerial Cableway / MyCiTi Bus / Cape Peninsula coastal drive',
    weather: {
      temp: 24,
      condition: 'Sunny coastal breeze with dramatic mountain shadows',
      icon: '🐧'
    },
    tags: ['Table Mountain', 'Boulders Beach Penguins', 'Cape of Good Hope', 'Chapman’s Peak Drive', 'V&A Waterfront'],
    smartTip: 'Buy Table Mountain cableway tickets online in advance and go on the very first clear sunny morning of your trip — weather changes fast and the cableway closes in high winds.',
    nearbyAttractionIds: ['zanzibar-tanzania', 'cairo-egypt'],
    alternativeIds: ['zanzibar-tanzania', 'rio-de-janeiro'],
    hourlyCrowd: [
      { hour: 8, label: '8 AM', level: 'low', percentage: 22 },
      { hour: 11, label: '11 AM', level: 'high', percentage: 82, isPeak: true },
      { hour: 14, label: '2 PM', level: 'moderate', percentage: 70 },
      { hour: 18, label: '6 PM', level: 'low', percentage: 35 }
    ],
    hotels: [
      {
        id: 'h-ct-1',
        name: 'The Silo Hotel (V&A Waterfront)',
        rating: 4.9,
        pricePerNight: 58000,
        distance: 'Above Zeitz MOCAA Museum, V&A Waterfront',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Architectural Masterpiece'
      }
    ],
    restaurants: [
      {
        id: 'r-ct-1',
        name: 'Kloof Street House',
        cuisine: 'Victorian Brasserie & South African Steaks',
        rating: 4.8,
        priceRange: 'ZAR 250 - ZAR 500',
        distance: 'Kloof Street',
        specialty: 'Grass-fed beef fillet with truffle mushroom sauce in a fairy-lit courtyard'
      }
    ]
  },
  {
    id: 'cairo-egypt',
    name: 'Cairo & The Great Pyramids of Giza',
    city: 'Cairo & Giza',
    state: 'Giza Governorate',
    country: 'Egypt',
    continent: 'Africa',
    flagEmoji: '🇪🇬',
    category: 'Historical Places',
    rating: 4.9,
    reviewsCount: 510000,
    description: 'The sole surviving Ancient Wonder of the World: Great Pyramids of Khufu, Khafre, and the enigmatic Sphinx.',
    longDescription: 'Cairo is the timeless gateway to ancient pharaonic civilizations. Stand beneath the colossal 4,500-year-old limestone blocks of the Great Pyramid of Giza, look into the eyes of the Great Sphinx, cruise the legendary Nile River on a wooden felucca, and explore treasures of Tutankhamun in the Grand Egyptian Museum.',
    heroImage: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 29.9792,
    lng: 31.1342,
    currentCrowdLevel: 'high',
    currentCrowdScore: 88,
    bestTimeToVisit: 'October to April (Cool comfortable 22°C desert winter weather)',
    peakVisitingHours: '10:00 AM - 02:30 PM (Midday tour bus arrivals and hot sun)',
    lessCrowdedTimings: '08:00 AM (Opening gates) & 04:00 PM sunset light over the plateau',
    entryFee: 'EGP 540 (~$11 USD) Giza Plateau Area ticket',
    timings: '08:00 AM - 05:00 PM Daily',
    estimatedVisitDuration: '3 - 5 hours',
    suggestedTransport: 'Cairo Metro Line 2 to Giza + Taxi / Uber directly to Giza Plateau Gate',
    weather: {
      temp: 26,
      condition: 'Warm golden sun over ancient desert sands',
      icon: '🐫'
    },
    tags: ['Great Pyramids', 'The Sphinx', 'Grand Egyptian Museum', 'Nile River Felucca', 'Ancient Wonder'],
    smartTip: 'Enter at 08:00 AM right as the ticket booth opens. Walk up to the Panoramic Viewpoint to photograph all three pyramids lined up before the camel tour groups arrive.',
    nearbyAttractionIds: ['dubai-uae', 'santorini-greece'],
    alternativeIds: ['dubai-uae'],
    hourlyCrowd: [
      { hour: 8, label: '8 AM', level: 'low', percentage: 25 },
      { hour: 11, label: '11 AM', level: 'high', percentage: 90, isPeak: true },
      { hour: 14, label: '2 PM', level: 'high', percentage: 85, isPeak: true },
      { hour: 16, label: '4 PM', level: 'low', percentage: 32 }
    ],
    hotels: [
      {
        id: 'h-cairo-1',
        name: 'Marriott Mena House, Cairo',
        rating: 4.9,
        pricePerNight: 32000,
        distance: 'Direct unobstructed garden views of the Pyramids',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Historic Palace Beside the Pyramids'
      }
    ],
    restaurants: [
      {
        id: 'r-cairo-1',
        name: 'Abou El Sid',
        cuisine: 'Traditional Egyptian Specialties',
        rating: 4.8,
        priceRange: 'EGP 300 - EGP 700',
        distance: 'Zamalek, Cairo',
        specialty: 'Authentic Molokhia with rabbit/chicken & Egyptian Stuffed Pigeon (Hamam Mahshi)'
      }
    ]
  },
  {
    id: 'zanzibar-tanzania',
    name: 'Zanzibar & Stone Town',
    city: 'Stone Town & Nungwi',
    state: 'Zanzibar Archipelago',
    country: 'Tanzania',
    continent: 'Africa',
    flagEmoji: '🇹🇿',
    category: 'Beaches',
    rating: 4.8,
    reviewsCount: 195000,
    description: 'Spice Island of turquoise Indian Ocean waters, UNESCO coral-rag Stone Town alleys, and white sand dhow cruises.',
    longDescription: 'Zanzibar is a mesmerizing fusion of Swahili, Arabic, Persian, and Indian culture off the coast of East Africa. Get lost in the historic carved wooden doors of UNESCO Stone Town, swim with green turtles in Nungwi, take an aromatic spice tour, and sail on a traditional wooden dhow at sunset.',
    heroImage: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80'
    ],
    lat: -6.1659,
    lng: 39.2026,
    currentCrowdLevel: 'low',
    currentCrowdScore: 36,
    bestTimeToVisit: 'June to October (Cool dry season) & December to February',
    peakVisitingHours: '05:00 PM - 09:00 PM (Forodhani Night Food Market in Stone Town)',
    lessCrowdedTimings: 'All day quiet beaches in Kendwa, Nungwi & Paje',
    entryFee: 'Free (Stone Town & Public Beaches) / $50 Visa on arrival',
    timings: '24/7 Open',
    estimatedVisitDuration: '3 - 6 Days',
    suggestedTransport: 'Azam Marine Fast Ferry from Dar es Salaam / Abeid Amani Karume International Airport',
    weather: {
      temp: 29,
      condition: 'Warm tropical trade winds and crystal turquoise surf',
      icon: '⛵'
    },
    tags: ['Stone Town UNESCO', 'Nungwi White Sand', 'Spice Island', 'Dhow Sunset Cruise', 'Coral Reefs'],
    smartTip: 'Visit Forodhani Gardens in Stone Town at 06:30 PM for the street market where local chefs prepare fresh grilled Zanzibar pizza, garlic butter calamari, and sugarcane ginger juice right on the seafront.',
    nearbyAttractionIds: ['cape-town-south-africa', 'maldives-islands'],
    alternativeIds: ['maldives-islands', 'phuket-thailand'],
    hourlyCrowd: [
      { hour: 9, label: '9 AM', level: 'low', percentage: 15 },
      { hour: 13, label: '1 PM', level: 'low', percentage: 28 },
      { hour: 18, label: '6 PM', level: 'moderate', percentage: 55 }
    ],
    hotels: [
      {
        id: 'h-zanz-1',
        name: 'The Residence Zanzibar',
        rating: 4.9,
        pricePerNight: 35000,
        distance: 'Kizimkazi Beachfront',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Private Oceanfront Villas'
      }
    ],
    restaurants: [
      {
        id: 'r-zanz-1',
        name: 'The Rock Restaurant Zanzibar',
        cuisine: 'Swahili-Seafood Fusion',
        rating: 4.8,
        priceRange: '$35 - $80',
        distance: 'Michamvi Pingwe Beach (Perched on an ocean rock)',
        specialty: 'Grilled jumbo prawns and Swahili seafood platter served on a tidal rock in the ocean'
      }
    ]
  }
];
