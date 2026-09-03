export type CrowdLevel = 'low' | 'moderate' | 'high';

export interface HourlyCrowd {
  hour: number; // 0-23
  label: string; // "6 AM", "12 PM"
  level: CrowdLevel;
  percentage: number; // 0-100
  isPeak?: boolean;
}

export interface Hotel {
  id: string;
  name: string;
  rating: number;
  pricePerNight: number;
  distance: string;
  image: string;
  tag: string;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  priceRange: string;
  distance: string;
  specialty: string;
}

export interface AlternativePlace {
  destinationId: string;
  name: string;
  reason: string;
  crowdLevel: CrowdLevel;
  crowdPercentage: number;
  distanceKm: number;
  travelTimeMins: number;
  image: string;
  highlights: string[];
}

export interface Destination {
  id: string;
  name: string;
  city: string;
  state: string;
  country?: string;
  continent?: 'Asia' | 'Europe' | 'Americas' | 'Africa' | 'Oceania' | string;
  flagEmoji?: string;
  category: 'Temples' | 'Beaches' | 'Hills' | 'Historical Places' | 'Nature' | 'Adventure' | 'City & Culture' | 'Iconic Wonders';
  rating: number;
  reviewsCount: number;
  description: string;
  longDescription: string;
  heroImage: string;
  gallery: string[];
  lat: number;
  lng: number;
  
  // Real-time & Crowd metadata
  currentCrowdLevel: CrowdLevel;
  currentCrowdScore: number; // 0-100%
  hourlyCrowd: HourlyCrowd[];
  bestTimeToVisit: string;
  peakVisitingHours: string;
  lessCrowdedTimings: string;
  
  // Visitor info
  entryFee: string;
  timings: string;
  estimatedVisitDuration: string;
  suggestedTransport: string;
  weather: {
    temp: number;
    condition: string;
    icon: string;
  };
  
  tags: string[];
  nearbyAttractionIds: string[];
  alternativeIds: string[];
  hotels: Hotel[];
  restaurants: Restaurant[];
  smartTip?: string;
}

export interface DayActivity {
  id: string;
  timeSlot: string; // "08:00 AM - 10:30 AM"
  destinationId?: string;
  title: string;
  type: 'attraction' | 'food' | 'travel' | 'leisure' | 'hotel';
  description: string;
  location: string;
  estimatedCost: number;
  crowdNote?: string;
  crowdLevel?: CrowdLevel;
  icon?: string;
}

export interface DayPlan {
  dayNumber: number;
  dateStr?: string;
  theme: string;
  morningSummary: string;
  activities: DayActivity[];
  suggestedHotel?: Hotel;
  dayBudget: number;
}

export interface Itinerary {
  id: string;
  title: string;
  destination: string;
  startingLocation: string;
  startDate: string;
  endDate: string;
  travelDays: number;
  travelersCount: number;
  travelerType: 'solo' | 'couple' | 'family' | 'friends';
  budgetLevel: 'budget' | 'moderate' | 'luxury';
  totalEstimatedBudget: number;
  budgetBreakdown: {
    accommodation: number;
    activitiesAndEntry: number;
    foodAndDining: number;
    transport: number;
    buffer: number;
  };
  interests: string[];
  preferredTransport: string;
  accommodationPreference: string;
  days: DayPlan[];
  crowdAvoidanceStrategies: string[];
  createdAt: string;
  coverImage: string;
}

export interface TripPlannerInput {
  startingLocation: string;
  destination: string;
  travelDays: number;
  travelDates: string;
  travelersCount: number;
  travelerType: 'solo' | 'couple' | 'family' | 'friends';
  budget: 'budget' | 'moderate' | 'luxury';
  interests: string[];
  preferredTransport: 'Car' | 'Bus' | 'Train' | 'Flight' | 'Cab';
  accommodationPreference: 'Hostel' | 'Budget Hotel' | 'Resort' | 'Heritage Stay' | 'Luxury 5-Star';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  membership: 'Standard Explorer' | 'Premium Traveler' | 'VIP Nomad';
  totalTripsCount: number;
  crowdHoursSaved: number;
  carbonSavedKg: number;
  preferredCategories: string[];
  recentSearches: string[];
  savedDestinationIds?: string[];
  isVerified?: boolean;
  emailVerified?: boolean;
  verificationCode?: string;
  verificationExpiresAt?: number;
  verifiedAt?: string;
  role?: 'traveler' | 'guide' | 'admin';
  authProvider?: 'password' | 'google' | 'demo';
  createdAt?: string;
  updatedAt?: string;
}

export interface UserReview {
  id: string;
  destinationId: string;
  userId?: string;
  userName: string;
  userAvatar?: string;
  travelerType: 'solo' | 'couple' | 'family' | 'friends' | 'photographer' | 'backpacker';
  rating: number; // 1 to 5
  subRatings?: {
    crowdAccuracy: number;
    cleanliness: number;
    accessibility: number;
    valueForMoney: number;
  };
  crowdExperienced: CrowdLevel;
  visitMonth: string;
  timeOfDay?: string;
  title: string;
  comment: string;
  proTip?: string;
  tags?: string[];
  photos?: string[];
  helpfulCount: number;
  isVerified: boolean;
  createdAt: string;
  isUserCreated?: boolean;
}

export interface ReviewSummary {
  averageRating: number;
  totalReviews: number;
  distribution: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  subScores: {
    crowdAccuracy: number;
    cleanliness: number;
    accessibility: number;
    valueForMoney: number;
  };
  crowdReport: {
    lowCount: number;
    moderateCount: number;
    highCount: number;
  };
}

export interface LatLngCoord {
  lat: number;
  lng: number;
}

export interface RouteStep {
  instruction: string;
  distance: string;
  duration: string;
  maneuver?: string;
}

export type TravelMode = 'DRIVE' | 'WALK' | 'BICYCLE' | 'RAIL' | 'BUS' | 'FLIGHT';

export interface RouteTrackingState {
  isTracking: boolean;
  travelMode?: TravelMode;
  userLocation: LatLngCoord | null;
  accuracyMeters?: number;
  heading?: number | null;
  speedKmh?: number | null;
  lastUpdated?: Date;
  selectedDestination: Destination | { name: string; lat: number; lng: number; address?: string; id?: string } | null;
  routeCoordinates: LatLngCoord[];
  totalDistanceMeters: number;
  totalDistanceFormatted: string;
  totalDurationSeconds: number;
  totalDurationFormatted: string;
  steps: RouteStep[];
  offRouteCount: number;
  status: 'idle' | 'locating' | 'routing' | 'tracking' | 'rerouting' | 'error' | 'reached';
  errorMessage: string | null;
  trafficCondition: 'light' | 'moderate' | 'heavy';
}

