import { Destination } from '../types';
import { WORLD_DESTINATIONS_DATA } from './worldDestinationsData';

export const INDIAN_DESTINATIONS_DATA: Destination[] = [
  // 1. TAJ MAHAL & MEHTAB BAGH (AGRA, UP)
  {
    id: 'taj-mahal-agra',
    name: 'Taj Mahal & Mehtab Bagh',
    city: 'Agra',
    state: 'Uttar Pradesh',
    category: 'Historical Places',
    rating: 4.9,
    reviewsCount: 285000,
    description: 'UNESCO World Heritage wonder of ivory-white marble mausoleum on the banks of Yamuna River.',
    longDescription: 'Commissioned in 1631 by Mughal Emperor Shah Jahan to house the tomb of his favourite wife Mumtaz Mahal, the Taj Mahal is an unparalleled masterpiece of architectural symmetry, intricate marble inlay pietra dura, and manicured Mughal charbagh gardens.',
    heroImage: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 27.1751,
    lng: 78.0421,
    currentCrowdLevel: 'high',
    currentCrowdScore: 92,
    bestTimeToVisit: '05:45 AM (Sunrise slot - misty pink reflections & zero queues)',
    peakVisitingHours: '10:30 AM - 04:30 PM (Queue wait 1.5 - 3 hours)',
    lessCrowdedTimings: '05:45 AM - 07:30 AM & Post 05:30 PM at Mehtab Bagh',
    entryFee: '₹50 Indians, ₹1100 Foreigners (+₹200 main mausoleum)',
    timings: '30 mins before sunrise to 30 mins before sunset (Friday Closed)',
    estimatedVisitDuration: '2.5 - 3.5 hours',
    suggestedTransport: 'Gatimaan Express / Yamuna Expressway from Delhi (3.5 hrs drive)',
    weather: {
      temp: 26,
      condition: 'Sunny with soft morning mist',
      icon: '🏛️'
    },
    tags: ['UNESCO Wonder', 'Mughal Architecture', 'Marble Inlay', 'Yamuna River', 'Sunrise View'],
    smartTip: 'Enter via the East Gate at 05:45 AM. For sunset without crowds, walk to Mehtab Bagh across the river for golden reflection photos.',
    nearbyAttractionIds: ['fatehpur-sikri', 'jaipur-hawa-mahal'],
    alternativeIds: ['fatehpur-sikri', 'chandragiri-fort'],
    hourlyCrowd: [
      { hour: 6, label: '6 AM', level: 'low', percentage: 22 },
      { hour: 8, label: '8 AM', level: 'moderate', percentage: 52 },
      { hour: 11, label: '11 AM', level: 'high', percentage: 92, isPeak: true },
      { hour: 14, label: '2 PM', level: 'high', percentage: 95, isPeak: true },
      { hour: 17, label: '5 PM', level: 'high', percentage: 80 },
      { hour: 18, label: '6 PM', level: 'low', percentage: 30 }
    ],
    hotels: [
      {
        id: 'h-agra-1',
        name: 'The Oberoi Amarvilas Agra',
        rating: 4.9,
        pricePerNight: 35000,
        distance: '600m from Taj Mahal (Direct window views)',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'World-Leading Luxury'
      },
      {
        id: 'h-agra-2',
        name: 'ITC Mughal - A Luxury Collection',
        rating: 4.7,
        pricePerNight: 8500,
        distance: '3.2 km from monument',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80',
        tag: 'Royal Mughal Spa & Gardens'
      }
    ],
    restaurants: [
      {
        id: 'r-agra-1',
        name: 'Peshawri at ITC Mughal',
        cuisine: 'North-Western Frontier & Mughlai',
        rating: 4.9,
        priceRange: '₹2000 - ₹3500 for two',
        distance: 'Fatehabad Road',
        specialty: 'Slow-cooked Dal Bukhara & Sikandari Raan'
      },
      {
        id: 'r-agra-2',
        name: 'Dasaprakash',
        cuisine: 'Vegetarian Indian & Authentic Thalis',
        rating: 4.6,
        priceRange: '₹500 - ₹900 for two',
        distance: 'Near Sadar Bazaar',
        specialty: 'Butter Dosa & Royal Petha Sweets'
      }
    ]
  },

  // 2. TIRUMALA VENKATESWARA TEMPLE (TIRUPATI, AP)
  {
    id: 'tirumala-temple',
    name: 'Sri Venkateswara Swamy Temple (Tirumala)',
    city: 'Tirupati',
    state: 'Andhra Pradesh',
    category: 'Temples',
    rating: 4.9,
    reviewsCount: 142500,
    description: 'The sacred world-renowned hilltop shrine of Lord Venkateswara atop the Seshachalam hills.',
    longDescription: 'Situated in the hill town of Tirumala at Tirupati, Sri Venkateswara Swami Temple is one of the most revered and visited pilgrimage centers in the world. Often referred to as Kaliyuga Vaikuntam, the temple attracts tens of thousands of devotees daily.',
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 13.6833,
    lng: 79.3472,
    currentCrowdLevel: 'high',
    currentCrowdScore: 88,
    bestTimeToVisit: 'Early morning (05:30 AM - 07:30 AM) or Post 09:30 PM',
    peakVisitingHours: '10:00 AM - 07:00 PM (Queue wait up to 4-8 hours)',
    lessCrowdedTimings: '05:30 AM - 07:00 AM & 10:00 PM - 11:30 PM',
    entryFee: 'Free (General Queue) / ₹300 Special Darshan (Advance Ticket)',
    timings: '03:00 AM - 11:30 PM Daily',
    estimatedVisitDuration: '3 - 6 hours (Darshan queue dependent)',
    suggestedTransport: 'APSRTC Ghat Electric Bus / Private Taxi up Tirumala Ghat Road',
    weather: {
      temp: 27,
      condition: 'Breezy & Pleasantly Warm',
      icon: '🌤️'
    },
    tags: ['Pilgrimage', 'Spiritual', 'Architecture', 'Sacred', 'Hilltop'],
    smartTip: 'Queue wait times exceed 5 hours during afternoon peak hours. Consider booking Virtual Seva or early morning Special Entry Darshan slots.',
    nearbyAttractionIds: ['srivari-museum', 'silathoranam', 'talakona-waterfalls', 'chandragiri-fort'],
    alternativeIds: ['srivari-museum', 'silathoranam', 'talakona-waterfalls'],
    hourlyCrowd: [
      { hour: 5, label: '5 AM', level: 'low', percentage: 25 },
      { hour: 7, label: '7 AM', level: 'moderate', percentage: 48 },
      { hour: 9, label: '9 AM', level: 'high', percentage: 75, isPeak: true },
      { hour: 11, label: '11 AM', level: 'high', percentage: 88, isPeak: true },
      { hour: 13, label: '1 PM', level: 'high', percentage: 92, isPeak: true },
      { hour: 15, label: '3 PM', level: 'high', percentage: 89, isPeak: true },
      { hour: 17, label: '5 PM', level: 'high', percentage: 84, isPeak: true },
      { hour: 19, label: '7 PM', level: 'high', percentage: 76 },
      { hour: 21, label: '9 PM', level: 'moderate', percentage: 50 },
      { hour: 23, label: '11 PM', level: 'low', percentage: 20 }
    ],
    hotels: [
      {
        id: 'h-tirupati-1',
        name: 'Fortune Select Grand Ridge',
        rating: 4.6,
        pricePerNight: 4200,
        distance: '4.5 km from foot of hills',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Top Rated Luxury'
      },
      {
        id: 'h-tirupati-2',
        name: 'Marasa Sarovar Premiere',
        rating: 4.7,
        pricePerNight: 5500,
        distance: '6.2 km from Alipiri',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80',
        tag: 'Spiritual Theme & Spa'
      }
    ],
    restaurants: [
      {
        id: 'r-tirupati-1',
        name: 'Minerva Grand Vegetarian',
        cuisine: 'Authentic South Indian & Thalis',
        rating: 4.8,
        priceRange: '₹300 - ₹600 for two',
        distance: 'Alipiri Road, Tirupati',
        specialty: 'Ghee Roast Dosa & Traditional Andhra Thali'
      }
    ]
  },

  // 3. VARANASI GHATS & KASHI VISHWANATH (VARANASI, UP)
  {
    id: 'varanasi-ghats',
    name: 'Varanasi Ghats & Kashi Vishwanath Corridor',
    city: 'Varanasi',
    state: 'Uttar Pradesh',
    category: 'Temples',
    rating: 4.9,
    reviewsCount: 195000,
    description: 'The spiritual capital of India with 84 sacred river ghats and grand evening Ganga Aarti.',
    longDescription: 'One of the oldest continuously inhabited cities in human history, Varanasi sits along the sacred Ganges. Highlights include dawn boat rides past Dashashwamedh and Assi Ghats, the newly inaugurated golden Kashi Vishwanath corridor, and mesmerizing Vedic Aarti ceremonies with roaring conch shells.',
    heroImage: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 25.3176,
    lng: 82.9739,
    currentCrowdLevel: 'high',
    currentCrowdScore: 89,
    bestTimeToVisit: '05:15 AM - 07:00 AM (Subah-e-Banaras dawn boat ride)',
    peakVisitingHours: '05:30 PM - 08:30 PM (Main Dashashwamedh Aarti crush)',
    lessCrowdedTimings: '05:00 AM - 07:30 AM & 12:00 PM - 03:00 PM',
    entryFee: 'Free Ghat Access / ₹300 Sugam Darshan (Temple)',
    timings: 'Ghats open 24/7 (Temple 03:00 AM - 11:00 PM)',
    estimatedVisitDuration: '2 - 3 Days',
    suggestedTransport: 'Hand-rowed wooden sunrise boat / E-Rickshaw along Godowlia',
    weather: {
      temp: 24,
      condition: 'Peaceful riverside breeze',
      icon: '🪔'
    },
    tags: ['Ganga Aarti', 'Spiritual', 'Ancient City', 'Sunrise Boat', 'Kashi Vishwanath'],
    smartTip: 'Instead of standing in thousands at Dashashwamedh, watch the Aarti from a private wooden boat on the Ganges, or attend the calmer Assi Ghat Aarti at dawn.',
    nearbyAttractionIds: ['taj-mahal-agra', 'tirumala-temple'],
    alternativeIds: ['rishikesh-yoga-ghats', 'amaravati-dhyana-buddha'],
    hourlyCrowd: [
      { hour: 5, label: '5 AM', level: 'low', percentage: 30 },
      { hour: 8, label: '8 AM', level: 'moderate', percentage: 55 },
      { hour: 12, label: '12 PM', level: 'moderate', percentage: 45 },
      { hour: 16, label: '4 PM', level: 'high', percentage: 78 },
      { hour: 19, label: '7 PM', level: 'high', percentage: 95, isPeak: true },
      { hour: 21, label: '9 PM', level: 'low', percentage: 35 }
    ],
    hotels: [
      {
        id: 'h-vns-1',
        name: 'BrijRama Palace - Heritage Grand on River Ganges',
        rating: 4.9,
        pricePerNight: 24000,
        distance: 'Directly on Darbhanga Ghat',
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80',
        tag: 'Palatial 18th-century Heritage'
      }
    ],
    restaurants: [
      {
        id: 'r-vns-1',
        name: 'Kashi Chat Bhandar',
        cuisine: 'Iconic Banarasi Street Delicacies',
        rating: 4.8,
        priceRange: '₹100 - ₹250',
        distance: 'Near Godowlia Crossing',
        specialty: 'Tamatar Chaat, Palak Chaat & Gulab Jamun'
      }
    ]
  },

  // 4. MUNNAR TEA GARDENS & ANAMUDI (KERALA)
  {
    id: 'munnar-tea-gardens',
    name: 'Munnar Tea Gardens & Eravikulam',
    city: 'Munnar',
    state: 'Kerala',
    category: 'Hills',
    rating: 4.9,
    reviewsCount: 168000,
    description: 'Emerald carpeted rolling tea plantations, cool misty mountain peaks, and Nilgiri Tahr habitat.',
    longDescription: 'Situated at 1,600m in the Western Ghats, Munnar was the summer resort of the British Raj. Blessed with sprawling tea estates, tumbling waterfalls like Attukal and Cheeyappara, and Anamudi (South India’s highest peak at 2,695m).',
    heroImage: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 10.0889,
    lng: 77.0595,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 58,
    bestTimeToVisit: '06:30 AM - 09:30 AM (Sunlight breaking through morning valley mist)',
    peakVisitingHours: '11:30 AM - 03:30 PM (Eravikulam National Park queue)',
    lessCrowdedTimings: '06:00 AM - 09:00 AM & Post 04:30 PM',
    entryFee: '₹200 Eravikulam Park, Tea Museum ₹150',
    timings: '07:30 AM - 04:30 PM',
    estimatedVisitDuration: '2 - 3 Days',
    suggestedTransport: 'Scenic drive via Kochi (125 km) or Coimbatore (155 km)',
    weather: {
      temp: 18,
      condition: 'Crisp mountain air & drifting clouds',
      icon: '🍃'
    },
    tags: ['Tea Plantations', 'Misty Hills', 'Western Ghats', 'Trekking', 'Eco Tourism'],
    smartTip: 'Take the scenic gap road bypass towards Lockhart tea estate for miles of secluded tea trails with virtually zero tourist vehicles.',
    nearbyAttractionIds: ['alleppey-backwaters', 'ooty-botanical-gardens'],
    alternativeIds: ['araku-valley', 'ooty-botanical-gardens'],
    hourlyCrowd: [
      { hour: 7, label: '7 AM', level: 'low', percentage: 18 },
      { hour: 10, label: '10 AM', level: 'moderate', percentage: 48 },
      { hour: 13, label: '1 PM', level: 'high', percentage: 72, isPeak: true },
      { hour: 16, label: '4 PM', level: 'moderate', percentage: 50 },
      { hour: 18, label: '6 PM', level: 'low', percentage: 22 }
    ],
    hotels: [
      {
        id: 'h-munnar-1',
        name: 'Fragrant Nature Munnar Resort',
        rating: 4.8,
        pricePerNight: 8500,
        distance: 'Pothamedu Viewpoint',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80',
        tag: 'Fireplace & Valley Views'
      }
    ],
    restaurants: [
      {
        id: 'r-munnar-1',
        name: 'Rapsy Restaurant',
        cuisine: 'Kerala Parotta, Beef Fry & Cardamom Tea',
        rating: 4.7,
        priceRange: '₹300 - ₹600 for two',
        distance: 'Munnar Town Center',
        specialty: 'Flaky Malabar Parotta with Pepper Chicken'
      }
    ]
  },

  // 5. GOLDEN TEMPLE (AMRITSAR, PUNJAB)
  {
    id: 'golden-temple-amritsar',
    name: 'Sri Harmandir Sahib (Golden Temple)',
    city: 'Amritsar',
    state: 'Punjab',
    category: 'Temples',
    rating: 4.9,
    reviewsCount: 220000,
    description: 'The holiest Gurdwara of Sikhism featuring 24-karat gold gilded sanctum and the world’s largest community kitchen.',
    longDescription: 'Surrounded by the holy Amrit Sarovar (Pool of Nectar), the Golden Temple welcomes people of all religions with equal grace. It operates the world’s largest Langar, feeding over 100,000 pilgrims free vegetarian meals daily with love and seva.',
    heroImage: 'https://images.unsplash.com/photo-1621847468516-1ed5d0df56fe?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1621847468516-1ed5d0df56fe?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 31.6200,
    lng: 74.8765,
    currentCrowdLevel: 'high',
    currentCrowdScore: 85,
    bestTimeToVisit: '04:00 AM (Palki Sahib ceremony) or 10:00 PM under illuminated marble pool',
    peakVisitingHours: '11:00 AM - 06:00 PM (Queue wait 1.5 - 2.5 hours)',
    lessCrowdedTimings: '03:30 AM - 06:00 AM & 10:30 PM - 01:00 AM',
    entryFee: 'Free for all (Free Community Kitchen Langar 24/7)',
    timings: 'Open 24 hours daily',
    estimatedVisitDuration: '3 - 4 hours',
    suggestedTransport: 'Free SGPC Bus from Amritsar Railway Station / 20 min cab from Airport',
    weather: {
      temp: 22,
      condition: 'Serene pool reflections & melodious hymns',
      icon: '✨'
    },
    tags: ['Spiritual Sanctum', 'Langar Seva', 'Golden Architecture', 'Sikh Heritage', 'Holy Sarovar'],
    smartTip: 'Visit at 10:30 PM for a soul-stirring experience when night golden lights shimmer across the tranquil holy pool.',
    nearbyAttractionIds: ['taj-mahal-agra', 'jaipur-hawa-mahal'],
    alternativeIds: ['varanasi-ghats', 'srivari-museum'],
    hourlyCrowd: [
      { hour: 4, label: '4 AM', level: 'low', percentage: 28 },
      { hour: 7, label: '7 AM', level: 'moderate', percentage: 50 },
      { hour: 11, label: '11 AM', level: 'high', percentage: 85, isPeak: true },
      { hour: 15, label: '3 PM', level: 'high', percentage: 88, isPeak: true },
      { hour: 18, label: '6 PM', level: 'high', percentage: 82 },
      { hour: 22, label: '10 PM', level: 'low', percentage: 32 }
    ],
    hotels: [
      {
        id: 'h-asr-1',
        name: 'Taj Swarna Amritsar',
        rating: 4.8,
        pricePerNight: 7500,
        distance: '4.5 km from Golden Temple',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Luxury 5-Star'
      }
    ],
    restaurants: [
      {
        id: 'r-asr-1',
        name: 'Kesar Da Dhaba',
        cuisine: 'Legendary Punjabi Cuisine (Established 1916)',
        rating: 4.8,
        priceRange: '₹400 - ₹800 for two',
        distance: 'Near Town Hall',
        specialty: 'Slow-cooked Dal Makhani, Laccha Paratha & Firni'
      }
    ]
  },

  // 6. JAIPUR HAWA MAHAL & AMBER FORT (RAJASTHAN)
  {
    id: 'jaipur-hawa-mahal',
    name: 'Hawa Mahal & Amber Palace',
    city: 'Jaipur',
    state: 'Rajasthan',
    category: 'Historical Places',
    rating: 4.8,
    reviewsCount: 185000,
    description: 'The Pink City’s iconic Palace of Winds with 953 honeycomb jharokhas and grand Rajput fortresses.',
    longDescription: 'Built in 1799 by Maharaja Sawai Pratap Singh, Hawa Mahal is a five-story pyramidal monument constructed from red and pink sandstone. Overlooking the bustling bazaars, it is paired with the magnificent hilltop Amber Fort with its mirror-inlaid Sheesh Mahal.',
    heroImage: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1585130401366-fe05a8d813c4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 26.9239,
    lng: 75.8267,
    currentCrowdLevel: 'high',
    currentCrowdScore: 86,
    bestTimeToVisit: '07:30 AM - 09:00 AM (Golden morning light on facade with zero traffic)',
    peakVisitingHours: '11:00 AM - 05:00 PM',
    lessCrowdedTimings: '07:30 AM - 09:00 AM & 06:30 PM - 07:30 PM',
    entryFee: '₹50 Indian citizens, ₹200 foreigners',
    timings: '09:00 AM - 05:00 PM',
    estimatedVisitDuration: '1.5 - 2 hours',
    suggestedTransport: 'Jaipur Metro (Badi Chaupar station - 2 min walk)',
    weather: {
      temp: 29,
      condition: 'Sunny desert golden hues',
      icon: '🏰'
    },
    tags: ['Pink City', 'Palace of Winds', 'Architecture', 'Royalty', 'Photography'],
    smartTip: 'For the most iconic photo of Hawa Mahal, sit at Tattoo Cafe or Wind View Cafe on the opposite rooftop with morning masala chai.',
    nearbyAttractionIds: ['taj-mahal-agra', 'chandragiri-fort'],
    alternativeIds: ['chandragiri-fort', 'chowmahalla-palace'],
    hourlyCrowd: [
      { hour: 8, label: '8 AM', level: 'low', percentage: 20 },
      { hour: 11, label: '11 AM', level: 'high', percentage: 78 },
      { hour: 14, label: '2 PM', level: 'high', percentage: 88, isPeak: true },
      { hour: 17, label: '5 PM', level: 'high', percentage: 82 },
      { hour: 19, label: '7 PM', level: 'moderate', percentage: 52 }
    ],
    hotels: [
      {
        id: 'h-jaipur-1',
        name: 'The Oberoi Rajvilas',
        rating: 4.9,
        pricePerNight: 32000,
        distance: 'Goner Road',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'World-Class Rajput Palace Living'
      }
    ],
    restaurants: [
      {
        id: 'r-jaipur-1',
        name: 'Laxmi Mishthan Bhandar (LMB)',
        cuisine: 'Authentic Rajasthani Thali & Ghewar Sweets',
        rating: 4.6,
        priceRange: '₹500 - ₹1000 for two',
        distance: 'Johari Bazaar',
        specialty: 'Dal Baati Churma, Pyaaz Kachori & Paneer Ghewar'
      }
    ]
  },

  // 7. LEH LADAKH & PANGONG TSO (LADAKH)
  {
    id: 'leh-ladakh-pangong',
    name: 'Pangong Tso & Leh Monasteries',
    city: 'Leh',
    state: 'Ladakh',
    category: 'Adventure',
    rating: 4.9,
    reviewsCount: 98000,
    description: 'High-altitude endorheic lake changing colors amidst rugged Himalayan trans-passes and Buddhist gompas.',
    longDescription: 'Situated at an elevation of 4,225m, Pangong Lake extends from India to Tibet. En route across the 17,590 ft Chang La pass, you witness snow marmots, centuries-old cliff monasteries like Thiksey and Hemis, and unpolluted starry skies.',
    heroImage: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 33.7595,
    lng: 78.6674,
    currentCrowdLevel: 'low',
    currentCrowdScore: 34,
    bestTimeToVisit: 'May to September (Crystal blue water & open high mountain passes)',
    peakVisitingHours: '12:00 PM - 03:00 PM',
    lessCrowdedTimings: '06:00 AM - 08:30 AM (Sunrise stillness)',
    entryFee: '₹400 Inner Line Permit (ILP)',
    timings: 'Open 24/7 (Day trips return by dusk)',
    estimatedVisitDuration: '2 Days (Overnight glamping)',
    suggestedTransport: '4x4 Scorpio / Innova Taxi / Himalayan 450 Bike',
    weather: {
      temp: 8,
      condition: 'Crisp high altitude sunshine & freezing night breeze',
      icon: '🏔️'
    },
    tags: ['High Altitude', 'Pangong Lake', 'Ladakh Gompa', 'Starry Nights', 'Adventure'],
    smartTip: 'Acclimatize 48 hours in Leh town before driving up to Pangong. Carry warm thermal windbreakers even in peak summer.',
    nearbyAttractionIds: ['manali-solang-valley'],
    alternativeIds: ['araku-valley'],
    hourlyCrowd: [
      { hour: 6, label: '6 AM', level: 'low', percentage: 12 },
      { hour: 9, label: '9 AM', level: 'low', percentage: 25 },
      { hour: 13, label: '1 PM', level: 'moderate', percentage: 48 },
      { hour: 16, label: '4 PM', level: 'low', percentage: 30 },
      { hour: 19, label: '7 PM', level: 'low', percentage: 10 }
    ],
    hotels: [
      {
        id: 'h-leh-1',
        name: 'The Grand Dragon Ladakh',
        rating: 4.8,
        pricePerNight: 14500,
        distance: 'Leh City',
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80',
        tag: 'Luxury Heated Mountain Hotel'
      }
    ],
    restaurants: [
      {
        id: 'r-leh-1',
        name: 'Bon Appetit Leh',
        cuisine: 'Tibetan Thukpa, Momos & Continental',
        rating: 4.8,
        priceRange: '₹600 - ₹1200 for two',
        distance: 'Changspa Road',
        specialty: 'Ladakhi Butter Tea, Steamed Tingmo & Yak Cheese Pizza'
      }
    ]
  },

  // 8. HAMPI VIJAYANAGARA RUINS (KARNATAKA)
  {
    id: 'hampi-ruins',
    name: 'Hampi Vijayanagara Monoliths & Virupaksha',
    city: 'Hampi',
    state: 'Karnataka',
    category: 'Historical Places',
    rating: 4.9,
    reviewsCount: 115000,
    description: 'UNESCO World Heritage open-air museum of colossal granite boulders, stone chariot, and Tungabhadra riverbanks.',
    longDescription: 'Hampi was the magnificent capital of the Vijayanagara Empire in the 14th century, once described by travelers as grander than Rome. Highlights include the musical stone pillars of Vittala Temple, the Stone Chariot, and sunsets from Matanga Hill.',
    heroImage: 'https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 15.3350,
    lng: 76.4600,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 48,
    bestTimeToVisit: '06:00 AM - 08:30 AM (Sunrise over Matanga Hill) / October to March',
    peakVisitingHours: '11:00 AM - 03:30 PM (Midday sun on boulders)',
    lessCrowdedTimings: '06:00 AM - 09:00 AM & 04:30 PM - 06:30 PM',
    entryFee: '₹40 ASI Combined Ticket',
    timings: '06:00 AM - 06:00 PM',
    estimatedVisitDuration: '2 - 3 Days',
    suggestedTransport: 'Rented Bicycle / Electric Moped / Hampi Express Train to Hospet',
    weather: {
      temp: 28,
      condition: 'Sunny breeze through ancient granite ruins',
      icon: '🛕'
    },
    tags: ['UNESCO Heritage', 'Stone Chariot', 'Ancient Citadel', 'Bouldering', 'Tungabhadra'],
    smartTip: 'Climb Matanga Hill at 5:45 AM for an ethereal 360-degree sunrise view overlooking the temple towers and boulder landscape.',
    nearbyAttractionIds: ['golconda-fort', 'chandragiri-fort'],
    alternativeIds: ['chandragiri-fort', 'undavalli-caves'],
    hourlyCrowd: [
      { hour: 6, label: '6 AM', level: 'low', percentage: 15 },
      { hour: 9, label: '9 AM', level: 'low', percentage: 32 },
      { hour: 12, label: '12 PM', level: 'moderate', percentage: 48 },
      { hour: 15, label: '3 PM', level: 'moderate', percentage: 55 },
      { hour: 18, label: '6 PM', level: 'low', percentage: 26 }
    ],
    hotels: [
      {
        id: 'h-hampi-1',
        name: 'Evolve Back Kamalapura Palace Hampi',
        rating: 4.9,
        pricePerNight: 28000,
        distance: '4 km from ruins',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Vijayanagara Palace Style Luxury'
      }
    ],
    restaurants: [
      {
        id: 'r-hampi-1',
        name: 'Mango Tree Restaurant',
        cuisine: 'South Indian Thalis, Hummus & Banana Lassi',
        rating: 4.7,
        priceRange: '₹300 - ₹600 for two',
        distance: 'Near Virupaksha Temple',
        specialty: 'Thali with Ghee Rice, Rasam & Fresh Mango Shakes'
      }
    ]
  },

  // 9. ALLEPPEY BACKWATERS (KERALA)
  {
    id: 'alleppey-backwaters',
    name: 'Alleppey Backwaters & Houseboat Cruises',
    city: 'Alappuzha',
    state: 'Kerala',
    category: 'Nature',
    rating: 4.8,
    reviewsCount: 135000,
    description: 'Venice of the East featuring tranquil labyrinth networks of canals, lagoons, and lush paddy fields.',
    longDescription: 'Glide gently on traditional wooden Kettuvallams through serene backwaters fringed with towering coconut palms. Experience authentic village life, freshwater toddy and Karimeen fish roasts, and magical sunset reflections over Vembanad Lake.',
    heroImage: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 9.4981,
    lng: 76.3388,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 56,
    bestTimeToVisit: '03:00 PM - 06:30 PM (Sunset cruise) & 06:30 AM dawn shikara',
    peakVisitingHours: '11:30 AM - 02:00 PM (Houseboat check-in bottlenecks at Finishing Point)',
    lessCrowdedTimings: '06:00 AM - 09:00 AM (Serene narrow canals)',
    entryFee: 'Free (Houseboats ₹7,000 - ₹18,000/night; Shikara ₹800/hr)',
    timings: 'Boats operate 06:00 AM - 06:30 PM',
    estimatedVisitDuration: '1 - 2 Days',
    suggestedTransport: '85 km from Kochi Airport (Cab / Scenic train along coast)',
    weather: {
      temp: 28,
      condition: 'Tropical canal breeze & gentle waters',
      icon: '🛶'
    },
    tags: ['Houseboat Cruise', 'Backwaters', 'Kerala Spice', 'Sunset Lake', 'Nature'],
    smartTip: 'Hire a quiet manual shikara boat into narrow village canals in Kainakary where massive houseboats cannot enter, for pure tranquil solitude.',
    nearbyAttractionIds: ['munnar-tea-gardens', 'palolem-beach-goa'],
    alternativeIds: ['munnar-tea-gardens', 'rishikonda-beach'],
    hourlyCrowd: [
      { hour: 7, label: '7 AM', level: 'low', percentage: 20 },
      { hour: 11, label: '11 AM', level: 'high', percentage: 75, isPeak: true },
      { hour: 15, label: '3 PM', level: 'moderate', percentage: 60 },
      { hour: 18, label: '6 PM', level: 'moderate', percentage: 48 },
      { hour: 20, label: '8 PM', level: 'low', percentage: 18 }
    ],
    hotels: [
      {
        id: 'h-alp-1',
        name: 'Kumarakom Lake Resort',
        rating: 4.9,
        pricePerNight: 18500,
        distance: 'Vembanad Lakefront',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80',
        tag: 'Heritage Villas & Meandering Pool'
      }
    ],
    restaurants: [
      {
        id: 'r-alp-1',
        name: 'Thaff Delicacy',
        cuisine: 'Kerala Seafood & Biryani',
        rating: 4.6,
        priceRange: '₹400 - ₹800 for two',
        distance: 'Near Boat Jetty',
        specialty: 'Karimeen Pollichathu (Pearl Spot in banana leaf) & Appam'
      }
    ]
  },

  // 10. GOA BEACHES (BAGA & PALOLEM)
  {
    id: 'baga-beach-goa',
    name: 'Baga & Calangute Beach',
    city: 'North Goa',
    state: 'Goa',
    category: 'Beaches',
    rating: 4.6,
    reviewsCount: 165000,
    description: 'Vibrant beach hotspot packed with water sports, beach shacks, music, and night life.',
    longDescription: 'Baga Beach is one of the most famous tourist destinations in North Goa. Known for its endless strip of beach cafes, parasailing, jet skiing, banana boat rides, and the legendary Tito’s Lane nightlife.',
    heroImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 15.5553,
    lng: 73.7517,
    currentCrowdLevel: 'high',
    currentCrowdScore: 92,
    bestTimeToVisit: '06:30 AM - 09:30 AM (Sunrise & quiet beach walks)',
    peakVisitingHours: '04:30 PM - 11:30 PM (Extreme crowd, traffic jams on Baga bridge)',
    lessCrowdedTimings: '06:00 AM - 10:30 AM',
    entryFee: 'Free Beach Entry',
    timings: 'Open 24/7',
    estimatedVisitDuration: '3 - 5 hours',
    suggestedTransport: 'Rented Scooter (Activa) / Self-drive Thar / Goa Miles Taxi',
    weather: {
      temp: 29,
      condition: 'Sunny tropical beach vibes',
      icon: '🏖️'
    },
    tags: ['Nightlife', 'Water Sports', 'Beach Shacks', 'High Energy', 'Goan Seafood'],
    smartTip: 'Baga is heavily congested during evenings. If looking for clean sand and peace, head to Morjim, Ashvem, or Palolem Beach instead.',
    nearbyAttractionIds: ['palolem-beach-goa'],
    alternativeIds: ['palolem-beach-goa', 'rishikonda-beach'],
    hourlyCrowd: [
      { hour: 7, label: '7 AM', level: 'low', percentage: 15 },
      { hour: 11, label: '11 AM', level: 'moderate', percentage: 48 },
      { hour: 15, label: '3 PM', level: 'high', percentage: 78 },
      { hour: 18, label: '6 PM', level: 'high', percentage: 96, isPeak: true },
      { hour: 21, label: '9 PM', level: 'high', percentage: 92, isPeak: true },
      { hour: 23, label: '11 PM', level: 'high', percentage: 84 }
    ],
    hotels: [
      {
        id: 'h-goa-1',
        name: 'W Goa (Vagator)',
        rating: 4.8,
        pricePerNight: 16500,
        distance: '6 km from Baga Beach',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80',
        tag: 'Luxury Cliff-side Resort'
      }
    ],
    restaurants: [
      {
        id: 'r-goa-1',
        name: 'Britto’s Bakery & Beach Shack',
        cuisine: 'Goan Fish Curry, Crabs & Prawns',
        rating: 4.6,
        priceRange: '₹800 - ₹1600 for two',
        distance: 'Right on Baga beach',
        specialty: 'Baked Crab, Goan Pork Vindaloo & Strawberry Tart'
      }
    ]
  },

  // 11. PALOLEM & BUTTERFLY BEACH (SOUTH GOA)
  {
    id: 'palolem-beach-goa',
    name: 'Palolem Beach & Butterfly Beach (South Goa)',
    city: 'South Goa (Canacona)',
    state: 'Goa',
    category: 'Beaches',
    rating: 4.9,
    reviewsCount: 42000,
    description: 'Serene crescent-shaped bay with calm swimming waters, swaying coconut groves, and dolphin boats.',
    longDescription: 'Palolem is South Goa’s most picturesque beach. Its crescent bay has gentle, shallow waves perfect for safe sea swimming, stand-up paddleboarding, and boat trips to secluded Butterfly Beach where dolphins play in the morning.',
    heroImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 15.0100,
    lng: 74.0231,
    currentCrowdLevel: 'low',
    currentCrowdScore: 32,
    bestTimeToVisit: '07:00 AM - 11:00 AM (Dolphin spotting) / Sunset',
    peakVisitingHours: '05:00 PM - 06:45 PM',
    lessCrowdedTimings: 'All day calm atmosphere',
    entryFee: 'Free',
    timings: 'Open 24/7',
    estimatedVisitDuration: 'Half Day to Full Day',
    suggestedTransport: '65 km from Dabolim Airport / 35 km from Margao station',
    weather: {
      temp: 27,
      condition: 'Peaceful turquoise waves & palm shade',
      icon: '🌴'
    },
    tags: ['Clean Beach', 'Dolphins', 'Kayaking', 'Silent Noise Parties', 'Low Crowd Escape'],
    smartTip: 'The ultimate escape from crowded North Goa! Rent a kayak for ₹200 and paddle around Monkey Island at the north end of the bay.',
    nearbyAttractionIds: ['baga-beach-goa'],
    alternativeIds: ['baga-beach-goa'],
    hourlyCrowd: [
      { hour: 7, label: '7 AM', level: 'low', percentage: 12 },
      { hour: 10, label: '10 AM', level: 'low', percentage: 25 },
      { hour: 14, label: '2 PM', level: 'low', percentage: 32 },
      { hour: 17, label: '5 PM', level: 'moderate', percentage: 48 },
      { hour: 20, label: '8 PM', level: 'low', percentage: 28 }
    ],
    hotels: [
      {
        id: 'h-palolem-1',
        name: 'The Lalit Golf & Spa Resort Goa',
        rating: 4.8,
        pricePerNight: 9500,
        distance: 'Rajbaga Beach (3 km from Palolem)',
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80',
        tag: 'Ultra-luxury South Goa Resort'
      }
    ],
    restaurants: [
      {
        id: 'r-palolem-1',
        name: 'Dropadi Seaside Restaurant',
        cuisine: 'Fresh Catch Seafood & Continental',
        rating: 4.8,
        priceRange: '₹700 - ₹1400 for two',
        distance: 'On Palolem sandfront',
        specialty: 'Butter Garlic Tiger Prawns & Kingfish Rava Fry'
      }
    ]
  },

  // 12. RISHIKESH YOGA & GANGA RIVER (UTTARAKHAND)
  {
    id: 'rishikesh-yoga-ghats',
    name: 'Rishikesh Yoga Capital & Triveni Ghat',
    city: 'Rishikesh',
    state: 'Uttarakhand',
    category: 'Adventure',
    rating: 4.8,
    reviewsCount: 112000,
    description: 'Yoga Capital of the World on the foothills of the Himalayas with white-water rafting, suspension bridges, and evening Triveni Aarti.',
    longDescription: 'Nestled where the emerald holy Ganges surges out of Himalayan canyons, Rishikesh is revered globally for meditation ashrams, Lakshman & Ram Jhula suspension bridges, thrilling Grade III-IV rapids rafting from Shivpuri, and soul-elevating sunset Ganga Maha Aarti.',
    heroImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 30.0869,
    lng: 78.2676,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 62,
    bestTimeToVisit: '06:00 AM - 09:00 AM (Sunrise yoga on white sandy riverbanks)',
    peakVisitingHours: '04:30 PM - 07:30 PM (Jhula bridges & Triveni Ghat rush)',
    lessCrowdedTimings: '06:00 AM - 10:00 AM & 01:00 PM - 03:30 PM',
    entryFee: 'Free Ghats access (Rafting ₹800 - ₹1500 per person)',
    timings: 'Open 24/7 (Rafting 08:00 AM - 04:30 PM)',
    estimatedVisitDuration: '2 - 3 Days',
    suggestedTransport: '35 km from Dehradun Airport (DED) / Direct highway from Haridwar',
    weather: {
      temp: 21,
      condition: 'Refreshing mountain river breeze',
      icon: '🧘'
    },
    tags: ['Yoga Capital', 'White Water Rafting', 'Ganges River', 'Himalayan Foothills', 'Beatles Ashram'],
    smartTip: 'For peace away from commercial bridge traffic, cross over to the Beatles Ashram (Chaurasi Kutia) in the Rajaji tiger reserve boundary.',
    nearbyAttractionIds: ['manali-solang-valley', 'varanasi-ghats'],
    alternativeIds: ['varanasi-ghats', 'araku-valley'],
    hourlyCrowd: [
      { hour: 6, label: '6 AM', level: 'low', percentage: 22 },
      { hour: 9, label: '9 AM', level: 'moderate', percentage: 48 },
      { hour: 13, label: '1 PM', level: 'moderate', percentage: 55 },
      { hour: 17, label: '5 PM', level: 'high', percentage: 78, isPeak: true },
      { hour: 19, label: '7 PM', level: 'high', percentage: 82, isPeak: true }
    ],
    hotels: [
      {
        id: 'h-rsh-1',
        name: 'Ananda in the Himalayas',
        rating: 4.9,
        pricePerNight: 38000,
        distance: 'Narendra Nagar (15 km)',
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80',
        tag: 'World Number 1 Ayurvedic Spa'
      }
    ],
    restaurants: [
      {
        id: 'r-rsh-1',
        name: 'The Little Buddha Cafe',
        cuisine: 'Organic Vegan, Israeli, Woodfired Pizza',
        rating: 4.7,
        priceRange: '₹400 - ₹800 for two',
        distance: 'Laxman Jhula',
        specialty: 'Avocado Toast, Fresh Herbal Tea & Ganga River View'
      }
    ]
  },

  // 13. ARAKU VALLEY & COFFEE PLANTATIONS (AP)
  {
    id: 'araku-valley',
    name: 'Araku Valley & Coffee Plantations',
    city: 'Araku',
    state: 'Andhra Pradesh',
    category: 'Hills',
    rating: 4.9,
    reviewsCount: 48900,
    description: 'Enchanting hill station famous for rolling clouds, aromatic organic coffee, and tribal culture.',
    longDescription: 'Tucked into the Eastern Ghats at an elevation of 911 meters, Araku Valley is renowned for its organic Araku Coffee (which won global gold medals in Paris), waterfalls, indigenous tribal heritage, and thrilling Vistadome train rides through 58 tunnels.',
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 18.3273,
    lng: 82.8775,
    currentCrowdLevel: 'low',
    currentCrowdScore: 30,
    bestTimeToVisit: 'October to March (Crisp mist & blossoming coffee flowers)',
    peakVisitingHours: '11:00 AM - 02:00 PM at Borra Caves',
    lessCrowdedTimings: 'Early mornings (06:00 AM - 09:00 AM)',
    entryFee: '₹40 Coffee Museum, ₹80 Borra Caves',
    timings: 'Open 24/7 (Attractions 08:00 AM - 05:30 PM)',
    estimatedVisitDuration: '2 - 3 Days complete tour',
    suggestedTransport: 'Vistadome Glass Train from Visakhapatnam (KK Line) / Scenic Ghat Road',
    weather: {
      temp: 19,
      condition: 'Chilly morning fog & sunny afternoons',
      icon: '☕'
    },
    tags: ['Hill Station', 'Coffee Plantations', 'Mist', 'Waterfalls', 'Vistadome Train', 'Tribal Culture'],
    smartTip: 'Book the Vistadome coach from Vizag at least 2 weeks in advance for 360-degree glass roof views of the valley!',
    nearbyAttractionIds: ['borra-caves', 'talakona-waterfalls'],
    alternativeIds: ['ooty-botanical-gardens', 'manali-solang-valley'],
    hourlyCrowd: [
      { hour: 7, label: '7 AM', level: 'low', percentage: 14 },
      { hour: 10, label: '10 AM', level: 'low', percentage: 32 },
      { hour: 13, label: '1 PM', level: 'moderate', percentage: 45 },
      { hour: 16, label: '4 PM', level: 'low', percentage: 28 },
      { hour: 19, label: '7 PM', level: 'low', percentage: 16 }
    ],
    hotels: [
      {
        id: 'h-araku-1',
        name: 'Haritha Valley Resort (APTDC)',
        rating: 4.5,
        pricePerNight: 2800,
        distance: 'Central Araku',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=400&q=80',
        tag: 'Government Resort with Garden Views'
      }
    ],
    restaurants: [
      {
        id: 'r-araku-1',
        name: 'Araku Coffee House & Bakery',
        cuisine: 'Single Origin Espresso & Snacks',
        rating: 4.9,
        priceRange: '₹150 - ₹350',
        distance: 'Opposite Tribal Museum',
        specialty: 'Araku Peaberry Pour-over & Bamboo Chicken'
      }
    ]
  },

  // 14. BORRA CAVES (ARAKU, AP)
  {
    id: 'borra-caves',
    name: 'Borra Caves & Ananthagiri Hills',
    city: 'Araku Valley',
    state: 'Andhra Pradesh',
    category: 'Nature',
    rating: 4.8,
    reviewsCount: 37400,
    description: 'Millions-of-years-old stalactite and stalagmite limestone caves illuminated with LED lights.',
    longDescription: 'Discovered in 1807 by William King, the Borra Caves are one of the deepest caves in India, located at 705m elevation. The Gosthani river flows through the base creating marvelous natural limestone architecture resembling Shiva lingams and deities.',
    heroImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 18.2833,
    lng: 83.0333,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 62,
    bestTimeToVisit: '09:00 AM - 11:00 AM (Early entry avoids tour buses)',
    peakVisitingHours: '12:00 PM - 03:30 PM',
    lessCrowdedTimings: '09:00 AM - 10:30 AM & 04:00 PM - 05:00 PM',
    entryFee: '₹80 adults, ₹60 children, ₹100 camera',
    timings: '09:00 AM - 05:00 PM (Lunch break 01:00 - 02:00 PM)',
    estimatedVisitDuration: '1.5 - 2 hours',
    suggestedTransport: '30 km from Araku / Train station Borra Guhalu',
    weather: {
      temp: 20,
      condition: 'Naturally cool cave interior',
      icon: '🪨'
    },
    tags: ['Limestone Caves', 'Geology', 'Illumination', 'Adventure', 'Nature'],
    smartTip: 'Wear slip-resistant sneakers as cave limestone stairs can be damp from natural spring drippings.',
    nearbyAttractionIds: ['araku-valley'],
    alternativeIds: ['araku-valley'],
    hourlyCrowd: [
      { hour: 9, label: '9 AM', level: 'low', percentage: 22 },
      { hour: 11, label: '11 AM', level: 'moderate', percentage: 55 },
      { hour: 13, label: '1 PM', level: 'high', percentage: 78, isPeak: true },
      { hour: 15, label: '3 PM', level: 'moderate', percentage: 60 },
      { hour: 17, label: '5 PM', level: 'low', percentage: 20 }
    ],
    hotels: [],
    restaurants: []
  },

  // 15. RISHIKONDA BLUE FLAG BEACH (VIZAG, AP)
  {
    id: 'rishikonda-beach',
    name: 'Rishikonda Blue Flag Beach',
    city: 'Visakhapatnam',
    state: 'Andhra Pradesh',
    category: 'Beaches',
    rating: 4.8,
    reviewsCount: 52000,
    description: 'Pristine certified Blue Flag beach ideal for water sports, surfing, and golden sand walks.',
    longDescription: 'Known as the Jewel of the East Coast, Rishikonda is nestled between green hills and the Bay of Bengal. Having earned the prestigious international eco-label Blue Flag certification, it offers kayaking, jet skiing, speed boating, and cleanest golden shores.',
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 17.7816,
    lng: 83.3838,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 54,
    bestTimeToVisit: '06:00 AM - 08:30 AM (Sunrise & Surfing) / 04:30 PM - 06:30 PM',
    peakVisitingHours: '04:30 PM - 07:00 PM weekends',
    lessCrowdedTimings: '06:00 AM - 10:00 AM (Serene and clean)',
    entryFee: '₹20 Blue Flag Eco maintenance',
    timings: '05:30 AM - 07:30 PM',
    estimatedVisitDuration: '2 - 3 hours',
    suggestedTransport: '12 km along Vizag-Bheemili Marine Drive (Scenic drive)',
    weather: {
      temp: 28,
      condition: 'Ocean Breeze & Golden Sun',
      icon: '🏄‍♂️'
    },
    tags: ['Blue Flag Beach', 'Water Sports', 'Surfing', 'Coastline', 'Sunrise'],
    smartTip: 'For a quieter sea experience away from city rush, visit before 9:00 AM when the sea is calm for kayaking.',
    nearbyAttractionIds: ['araku-valley'],
    alternativeIds: ['baga-beach-goa'],
    hourlyCrowd: [
      { hour: 6, label: '6 AM', level: 'low', percentage: 18 },
      { hour: 9, label: '9 AM', level: 'low', percentage: 28 },
      { hour: 12, label: '12 PM', level: 'moderate', percentage: 45 },
      { hour: 16, label: '4 PM', level: 'moderate', percentage: 65 },
      { hour: 18, label: '6 PM', level: 'high', percentage: 74, isPeak: true },
      { hour: 20, label: '8 PM', level: 'low', percentage: 30 }
    ],
    hotels: [
      {
        id: 'h-vizag-1',
        name: 'Radisson Blu Resort Vizag',
        rating: 4.8,
        pricePerNight: 7200,
        distance: 'Direct beachfront Rishikonda',
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80',
        tag: 'Luxury Beach Resort'
      }
    ],
    restaurants: []
  },

  // 16. CHARMINAR & LAAD BAZAAR (HYDERABAD)
  {
    id: 'charminar-hyderabad',
    name: 'Charminar & Laad Bazaar',
    city: 'Hyderabad',
    state: 'Telangana',
    category: 'Historical Places',
    rating: 4.7,
    reviewsCount: 198000,
    description: 'Iconic 16th-century four-minaret monument and the bustling pearl and lac bangle markets.',
    longDescription: 'Commissioned in 1591 by Muhammad Quli Qutb Shah, the Charminar is a global symbol of Hyderabad. Featuring Indo-Islamic architecture, it overlooks the historic Mecca Masjid, radiant pearl bazaars, and legendary Irani chai spots.',
    heroImage: 'https://images.unsplash.com/photo-1585130401366-fe05a8d813c4?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1585130401366-fe05a8d813c4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 17.3616,
    lng: 78.4747,
    currentCrowdLevel: 'high',
    currentCrowdScore: 90,
    bestTimeToVisit: '07:30 AM - 09:30 AM (Empty courtyard & fresh Osmania biscuits)',
    peakVisitingHours: '04:00 PM - 09:30 PM (Heavy crowd & narrow vehicle traffic)',
    lessCrowdedTimings: '07:00 AM - 09:30 AM & 01:30 PM - 03:00 PM',
    entryFee: '₹25 Indian citizens, ₹300 foreigners',
    timings: '09:00 AM - 05:30 PM (Monument), Bazaar open till 11:00 PM',
    estimatedVisitDuration: '2 - 3 hours (including surrounding markets)',
    suggestedTransport: 'Hyderabad Metro (MGBS or Sultan Bazaar station + Auto) / Cab',
    weather: {
      temp: 30,
      condition: 'Warm and vibrant',
      icon: '🕌'
    },
    tags: ['Iconic Monument', 'Qutb Shahi', 'Irani Chai', 'Pearls & Bangles', 'Food Street'],
    smartTip: 'During high evening crowd, walk 10 minutes to the majestic Chowmahalla Palace for a calm heritage walk.',
    nearbyAttractionIds: ['chowmahalla-palace', 'golconda-fort'],
    alternativeIds: ['chowmahalla-palace', 'golconda-fort'],
    hourlyCrowd: [
      { hour: 8, label: '8 AM', level: 'low', percentage: 20 },
      { hour: 11, label: '11 AM', level: 'moderate', percentage: 60 },
      { hour: 14, label: '2 PM', level: 'moderate', percentage: 65 },
      { hour: 17, label: '5 PM', level: 'high', percentage: 90, isPeak: true },
      { hour: 19, label: '7 PM', level: 'high', percentage: 95, isPeak: true },
      { hour: 21, label: '9 PM', level: 'high', percentage: 88 }
    ],
    hotels: [
      {
        id: 'h-hyd-1',
        name: 'Taj Falaknuma Palace',
        rating: 4.9,
        pricePerNight: 28000,
        distance: '4.5 km from Charminar',
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80',
        tag: 'Nizam Royal Palace Hotel'
      }
    ],
    restaurants: [
      {
        id: 'r-hyd-1',
        name: 'Nimrah Cafe and Bakery',
        cuisine: 'Hyderabadi Irani Chai & Osmania Biscuits',
        rating: 4.9,
        priceRange: '₹50 - ₹150',
        distance: 'Directly adjacent to Charminar',
        specialty: 'Zaffrani Tea with Khari Biscuit & Bun Maska'
      }
    ]
  },

  // 17. CHOWMAHALLA PALACE (HYDERABAD)
  {
    id: 'chowmahalla-palace',
    name: 'Chowmahalla Palace & Vintage Cars',
    city: 'Hyderabad',
    state: 'Telangana',
    category: 'Historical Places',
    rating: 4.8,
    reviewsCount: 38900,
    description: 'Opulent palace of the Nizams featuring Belgian crystal chandeliers and 1912 Rolls Royce.',
    longDescription: 'Chowmahalla Palace was the seat of the Asaf Jahi dynasty and the official residence of the Nizams of Hyderabad. With courtyards, fountain gardens, the Durbar Hall (Khilwat Mubarak), and a vintage car collection, it offers unmatched royal elegance with far fewer crowds than Charminar.',
    heroImage: 'https://images.unsplash.com/photo-1585130401366-fe05a8d813c4?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1585130401366-fe05a8d813c4?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 17.3578,
    lng: 78.4716,
    currentCrowdLevel: 'low',
    currentCrowdScore: 32,
    bestTimeToVisit: '10:30 AM - 01:00 PM (Tranquil royal courtyards)',
    peakVisitingHours: '03:30 PM - 04:45 PM',
    lessCrowdedTimings: '10:00 AM - 01:30 PM',
    entryFee: '₹100 Indians, ₹400 Foreigners',
    timings: '10:00 AM - 05:00 PM (Friday Closed)',
    estimatedVisitDuration: '2 hours',
    suggestedTransport: '1.2 km from Charminar (5 min Auto/E-rickshaw)',
    weather: {
      temp: 28,
      condition: 'Shaded palace corridors & cool fountains',
      icon: '👑'
    },
    tags: ['Nizam Palace', 'Vintage Cars', 'Chandeliers', 'Low Crowd Alternative', 'Royalty'],
    smartTip: 'When Charminar is bursting with crowds, escape here! Just a 10-minute walk into peaceful gardens and grand royal pavilions.',
    nearbyAttractionIds: ['charminar-hyderabad', 'golconda-fort'],
    alternativeIds: ['charminar-hyderabad'],
    hourlyCrowd: [
      { hour: 10, label: '10 AM', level: 'low', percentage: 18 },
      { hour: 12, label: '12 PM', level: 'low', percentage: 32 },
      { hour: 14, label: '2 PM', level: 'low', percentage: 35 },
      { hour: 16, label: '4 PM', level: 'moderate', percentage: 44 }
    ],
    hotels: [],
    restaurants: []
  },

  // 18. GOLCONDA FORT (HYDERABAD)
  {
    id: 'golconda-fort',
    name: 'Golconda Fort & Acoustic Echo Dome',
    city: 'Hyderabad',
    state: 'Telangana',
    category: 'Historical Places',
    rating: 4.7,
    reviewsCount: 110000,
    description: 'Medieval citadel famed for acoustic engineering, diamond vaults (Koh-i-Noor origin), and hilltop sunset views.',
    longDescription: 'Golconda Fort was the capital of the medieval Sultanate of the Qutb Shahi dynasty. Famed for its ingenious acoustics where a hand clap at the entry gate can be clearly heard at the top pavilion 1 km away, it was the trading epicenter for world diamonds like the Koh-i-Noor and Hope Diamond.',
    heroImage: 'https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 17.3833,
    lng: 78.4011,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 58,
    bestTimeToVisit: '08:30 AM - 11:00 AM (Cool breeze for climbing) or 04:30 PM for sunset',
    peakVisitingHours: '04:00 PM - 06:30 PM (Evening Sound & Light show crowd)',
    lessCrowdedTimings: '08:30 AM - 11:00 AM',
    entryFee: '₹25 ASI Ticket, ₹140 Sound & Light Show',
    timings: '08:30 AM - 05:30 PM (Fort), Show 06:30 PM - 08:30 PM',
    estimatedVisitDuration: '2.5 - 3.5 hours',
    suggestedTransport: '11 km from Hyderabad city center (Cab / Direct RTC Bus)',
    weather: {
      temp: 29,
      condition: 'Clear skies with hilltop wind',
      icon: '🏰'
    },
    tags: ['Citadel', 'Diamond History', 'Acoustics', 'Trek', 'Sunset View'],
    smartTip: 'Climb 360 stone stairs to the Baradari pavilion at the summit for a breathtaking panoramic view of the entire Hyderabad skyline.',
    nearbyAttractionIds: ['charminar-hyderabad', 'chowmahalla-palace'],
    alternativeIds: ['charminar-hyderabad'],
    hourlyCrowd: [
      { hour: 9, label: '9 AM', level: 'low', percentage: 22 },
      { hour: 12, label: '12 PM', level: 'low', percentage: 38 },
      { hour: 15, label: '3 PM', level: 'moderate', percentage: 58 },
      { hour: 17, label: '5 PM', level: 'high', percentage: 76, isPeak: true },
      { hour: 19, label: '7 PM', level: 'moderate', percentage: 50 }
    ],
    hotels: [],
    restaurants: []
  },

  // 19. TALAKONA WATERFALLS (AP)
  {
    id: 'talakona-waterfalls',
    name: 'Talakona Waterfalls & SV National Park',
    city: 'Near Tirupati',
    state: 'Andhra Pradesh',
    category: 'Nature',
    rating: 4.8,
    reviewsCount: 22800,
    description: 'The highest waterfall in Andhra Pradesh nestled inside Sri Venkateswara National Park.',
    longDescription: 'Falling from a height of 270 feet, Talakona Waterfalls is surrounded by dense greenery, rich biodiversity, and medicinal herbal plants. It features a scenic 240-meter canopy rope walk through the tree tops and forest nature walks.',
    heroImage: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 13.8058,
    lng: 79.2125,
    currentCrowdLevel: 'low',
    currentCrowdScore: 32,
    bestTimeToVisit: '08:00 AM - 11:00 AM (Post-monsoon Sept to Feb)',
    peakVisitingHours: '01:00 PM - 03:30 PM (Weekend afternoons)',
    lessCrowdedTimings: '07:00 AM - 10:30 AM Weekdays',
    entryFee: '₹50 per person (Eco-tourism fee)',
    timings: '06:00 AM - 05:00 PM',
    estimatedVisitDuration: '3 - 4 hours',
    suggestedTransport: 'Private Cab (48 km, 1.2 hrs drive from Tirupati)',
    weather: {
      temp: 23,
      condition: 'Refreshing forest mist',
      icon: '🌊'
    },
    tags: ['Waterfalls', 'Trekking', 'Eco-Tourism', 'Canopy Walk', 'Hidden Gem'],
    smartTip: 'The ultimate crowd escape when Tirumala temple is packed! Clear stream pools with natural therapeutic mineral waters.',
    nearbyAttractionIds: ['chandragiri-fort', 'tirumala-temple'],
    alternativeIds: ['tirumala-temple'],
    hourlyCrowd: [
      { hour: 7, label: '7 AM', level: 'low', percentage: 10 },
      { hour: 9, label: '9 AM', level: 'low', percentage: 22 },
      { hour: 12, label: '12 PM', level: 'moderate', percentage: 38 },
      { hour: 14, label: '2 PM', level: 'moderate', percentage: 42 },
      { hour: 16, label: '4 PM', level: 'low', percentage: 25 }
    ],
    hotels: [],
    restaurants: []
  },

  // 20. CHANDRAGIRI FORT (TIRUPATI, AP)
  {
    id: 'chandragiri-fort',
    name: 'Chandragiri Fort & Raja Mahal',
    city: 'Tirupati',
    state: 'Andhra Pradesh',
    category: 'Historical Places',
    rating: 4.6,
    reviewsCount: 16800,
    description: '11th-century Vijayanagara imperial fort with Raja Mahal palace architecture and evening laser shows.',
    longDescription: 'Chandragiri was the 4th capital of the Vijayanagara Empire. The Raja Mahal palace was built using stone, brick, lime mortar and devoid of timber. Surrounding moat and gardens provide a tranquil glimpse into medieval royal splendor.',
    heroImage: 'https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 13.5833,
    lng: 79.3167,
    currentCrowdLevel: 'low',
    currentCrowdScore: 26,
    bestTimeToVisit: '03:30 PM - 07:30 PM for Fort exploration and Sound & Light show',
    peakVisitingHours: '05:30 PM - 06:30 PM',
    lessCrowdedTimings: '10:00 AM - 03:00 PM',
    entryFee: '₹25 for Fort, ₹60 for Light Show',
    timings: '09:00 AM - 07:30 PM',
    estimatedVisitDuration: '2 - 3 hours',
    suggestedTransport: '14 km from Tirupati town (Auto or Cab)',
    weather: {
      temp: 26,
      condition: 'Sunny with cool evening breezes',
      icon: '🏰'
    },
    tags: ['Heritage', 'Fortress', 'Light Show', 'Vijayanagara History', 'Photography'],
    smartTip: 'Do not miss the 7:00 PM Telugu and 8:00 PM English Sound & Light show narrating Vijayanagara emperors.',
    nearbyAttractionIds: ['talakona-waterfalls', 'tirumala-temple'],
    alternativeIds: ['tirumala-temple'],
    hourlyCrowd: [
      { hour: 10, label: '10 AM', level: 'low', percentage: 15 },
      { hour: 13, label: '1 PM', level: 'low', percentage: 18 },
      { hour: 16, label: '4 PM', level: 'low', percentage: 28 },
      { hour: 18, label: '6 PM', level: 'moderate', percentage: 38 }
    ],
    hotels: [],
    restaurants: []
  },

  // 21. SOLANG VALLEY & MANALI (HIMACHAL)
  {
    id: 'manali-solang-valley',
    name: 'Solang Valley & Atal Tunnel (Manali)',
    city: 'Manali',
    state: 'Himachal Pradesh',
    category: 'Adventure',
    rating: 4.8,
    reviewsCount: 125000,
    description: 'Himalayan adventure haven for paragliding, skiing, snow parks, and high-altitude road trips.',
    longDescription: 'Situated at 8,400 feet, Solang Valley offers breathtaking views of glaciers and snow-capped mountain peaks. During winter it transforms into a ski paradise, while summer invites paragliders, ATV riders, and trekkers into the Himalayas.',
    heroImage: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 32.3167,
    lng: 77.1667,
    currentCrowdLevel: 'high',
    currentCrowdScore: 84,
    bestTimeToVisit: '08:00 AM - 10:30 AM (Avoids 2-hour valley traffic jam)',
    peakVisitingHours: '11:30 AM - 04:00 PM (Heavy mountain bottlenecks)',
    lessCrowdedTimings: '07:30 AM - 09:30 AM',
    entryFee: 'Free entry (Activities priced individually)',
    timings: '08:00 AM - 06:00 PM',
    estimatedVisitDuration: 'Full Day Adventure',
    suggestedTransport: '4x4 Cab / Rented Himalayan Royal Enfield',
    weather: {
      temp: 11,
      condition: 'Snow-capped peaks & crisp alpine chill',
      icon: '🏔️'
    },
    tags: ['Snow Mountains', 'Paragliding', 'Adventure', 'Himalayas', 'Atal Tunnel'],
    smartTip: 'Leave your Manali hotel by 7:00 AM to cross Solang roadblock before tour buses arrive. Wear layer clothing.',
    nearbyAttractionIds: ['araku-valley', 'ooty-botanical-gardens'],
    alternativeIds: ['araku-valley'],
    hourlyCrowd: [
      { hour: 7, label: '7 AM', level: 'low', percentage: 18 },
      { hour: 10, label: '10 AM', level: 'high', percentage: 76 },
      { hour: 13, label: '1 PM', level: 'high', percentage: 90, isPeak: true },
      { hour: 16, label: '4 PM', level: 'high', percentage: 80 },
      { hour: 18, label: '6 PM', level: 'low', percentage: 25 }
    ],
    hotels: [
      {
        id: 'h-manali-1',
        name: 'The Himalayan Resort & Spa',
        rating: 4.8,
        pricePerNight: 12000,
        distance: 'Old Manali',
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80',
        tag: 'Victorian Castle Style'
      }
    ],
    restaurants: [
      {
        id: 'r-manali-1',
        name: 'Cafe 1947 (Old Manali)',
        cuisine: 'Italian, Trout Fish & Craft Coffee',
        rating: 4.8,
        priceRange: '₹700 - ₹1400 for two',
        distance: 'By the Manalsu River',
        specialty: 'Woodfired Pizza & Fresh Himalayan River Trout'
      }
    ]
  },

  // 22. OOTY NILGIRIS (TAMIL NADU)
  {
    id: 'ooty-botanical-gardens',
    name: 'Ooty (Udhagamandalam) & Nilgiri Toy Train',
    city: 'Ooty',
    state: 'Tamil Nadu',
    category: 'Hills',
    rating: 4.7,
    reviewsCount: 88000,
    description: 'Queen of Hill Stations with UNESCO heritage toy train, sprawling tea estates, and eucalyptus hills.',
    longDescription: 'Perched at 2,240 meters in the Nilgiri Hills, Ooty charms visitors with colonial heritage bungalows, the Government Botanical Garden with a 20-million-year-old fossilized tree trunk, boating on Ooty Lake, and panoramic tea plantations.',
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80'
    ],
    lat: 11.4102,
    lng: 76.6950,
    currentCrowdLevel: 'moderate',
    currentCrowdScore: 65,
    bestTimeToVisit: 'March to June & September to November',
    peakVisitingHours: '11:00 AM - 04:00 PM at Lake & Gardens',
    lessCrowdedTimings: '07:00 AM - 09:30 AM',
    entryFee: '₹40 Botanical Garden, ₹15 Ooty Lake entry',
    timings: '07:00 AM - 06:30 PM',
    estimatedVisitDuration: '2 - 3 Days',
    suggestedTransport: 'Nilgiri Heritage Toy Train from Mettupalayam / Road from Coimbatore (88 km)',
    weather: {
      temp: 16,
      condition: 'Misty mountain breeze & fresh pine scent',
      icon: '🌲'
    },
    tags: ['Hill Station', 'UNESCO Toy Train', 'Tea Estates', 'Botanical Garden', 'Pleasant Weather'],
    smartTip: 'Main Ooty lake gets extremely noisy on weekends. For total quiet, take a taxi to Avalanche Lake or Pykara Lake (25 km away).',
    nearbyAttractionIds: ['araku-valley'],
    alternativeIds: ['araku-valley'],
    hourlyCrowd: [
      { hour: 7, label: '7 AM', level: 'low', percentage: 16 },
      { hour: 10, label: '10 AM', level: 'moderate', percentage: 48 },
      { hour: 13, label: '1 PM', level: 'high', percentage: 74, isPeak: true },
      { hour: 16, label: '4 PM', level: 'moderate', percentage: 65 },
      { hour: 18, label: '6 PM', level: 'low', percentage: 30 }
    ],
    hotels: [
      {
        id: 'h-ooty-1',
        name: 'Savoy - IHCL SeleQtions',
        rating: 4.8,
        pricePerNight: 8500,
        distance: 'Central Ooty',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
        tag: 'Colonial Luxury Heritage'
      }
    ],
    restaurants: []
  }
];

export const DESTINATIONS_DATA: Destination[] = [
  ...INDIAN_DESTINATIONS_DATA,
  ...WORLD_DESTINATIONS_DATA
];

export const REGIONS = [
  { id: 'All', name: 'All Regions', icon: '🌐' },
  { id: 'Asia', name: 'Asia', icon: '🌏' },
  { id: 'Europe', name: 'Europe', icon: '🇪🇺' },
  { id: 'Americas', name: 'Americas', icon: '🌎' },
  { id: 'Africa', name: 'Africa & Middle East', icon: '🌍' },
  { id: 'Oceania', name: 'Oceania & Pacific', icon: '🇦🇺' },
  { id: 'India', name: 'Incredible India', icon: '🇮🇳' }
];

export const CATEGORIES = [
  { id: 'All', name: 'All Destinations', icon: '🌍', count: DESTINATIONS_DATA.length },
  { id: 'Iconic Wonders', name: 'Iconic Wonders', icon: '✨', count: 6 },
  { id: 'Temples', name: 'Temples & Spiritual', icon: '🛕', count: 5 },
  { id: 'Historical Places', name: 'Historical & Forts', icon: '🏰', count: 12 },
  { id: 'Beaches', name: 'Beaches & Islands', icon: '🏖️', count: 7 },
  { id: 'City & Culture', name: 'City & Culture', icon: '🏙️', count: 8 },
  { id: 'Hills', name: 'Hills & Mountains', icon: '⛰️', count: 4 },
  { id: 'Nature', name: 'Nature & Wildlife', icon: '🌿', count: 5 },
  { id: 'Adventure', name: 'Adventure & Snow', icon: '⛷️', count: 2 }
];
