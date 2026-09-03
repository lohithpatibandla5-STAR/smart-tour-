import { DESTINATIONS_DATA } from '../data/destinationsData';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  modelUsed?: string;
  suggestedDestinations?: string[];
  detectedPlaces?: string[];
  isItinerary?: boolean;
  intentAction?: {
    type: 'plan-trip' | 'explore-map' | 'crowd-status' | 'view-saved';
    label: string;
    icon: string;
    targetPlace?: string;
  };
}

export interface LanguageOption {
  id: string;
  name: string;
  native: string;
  code: string;
  speechLang: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { id: 'auto', name: 'Auto Detect', native: '✨ Auto Detect', code: 'auto', speechLang: 'en-US' },
  { id: 'en', name: 'English', native: 'English', code: 'en-US', speechLang: 'en-US' },
  { id: 'te', name: 'Telugu', native: 'తెలుగు', code: 'te-IN', speechLang: 'te-IN' },
  { id: 'hi', name: 'Hindi', native: 'हिन्दी', code: 'hi-IN', speechLang: 'hi-IN' },
  { id: 'ta', name: 'Tamil', native: 'தமிழ்', code: 'ta-IN', speechLang: 'ta-IN' },
  { id: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', code: 'kn-IN', speechLang: 'kn-IN' },
  { id: 'ml', name: 'Malayalam', native: 'മലയാളം', code: 'ml-IN', speechLang: 'ml-IN' },
  { id: 'bn', name: 'Bengali', native: 'বাংলা', code: 'bn-IN', speechLang: 'bn-IN' },
  { id: 'mr', name: 'Marathi', native: 'मराठी', code: 'mr-IN', speechLang: 'mr-IN' },
  { id: 'es', name: 'Spanish', native: 'Español', code: 'es-ES', speechLang: 'es-ES' },
  { id: 'fr', name: 'French', native: 'Français', code: 'fr-FR', speechLang: 'fr-FR' },
  { id: 'de', name: 'German', native: 'Deutsch', code: 'de-DE', speechLang: 'de-DE' },
  { id: 'ja', name: 'Japanese', native: '日本語', code: 'ja-JP', speechLang: 'ja-JP' },
  { id: 'ko', name: 'Korean', native: '한국어', code: 'ko-KR', speechLang: 'ko-KR' },
  { id: 'zh', name: 'Chinese', native: '中文', code: 'zh-CN', speechLang: 'zh-CN' },
  { id: 'ar', name: 'Arabic', native: 'العربية', code: 'ar-SA', speechLang: 'ar-SA' },
];

export const TRAVEL_PREFERENCES = [
  'Solo',
  'Family',
  'Couple',
  'Friends',
  'Adventure',
  'Nature',
  'History',
  'Food',
  'Shopping',
  'Photography',
  'Luxury',
  'Budget'
] as const;

export type TravelPreference = typeof TRAVEL_PREFERENCES[number];

export interface QuickActionItem {
  id: string;
  label: string;
  icon: string;
  prompt: string;
}

export const QUICK_ACTIONS: QuickActionItem[] = [
  { id: 'nearby', label: 'Nearby Places', icon: '📍', prompt: 'Find the best tourist attractions and hidden gems near my current location.' },
  { id: 'plan', label: 'Plan Trip', icon: '🗺️', prompt: 'Help me plan a personalized multi-day travel itinerary with top sights and crowd avoidance.' },
  { id: 'hotels', label: 'Hotels', icon: '🏨', prompt: 'Recommend top-rated hotels, boutique stays, and budget accommodations with price ranges.' },
  { id: 'restaurants', label: 'Restaurants', icon: '🍴', prompt: 'Find authentic local dining spots, iconic regional foods, and popular restaurants.' },
  { id: 'budget', label: 'Budget Trip', icon: '💰', prompt: 'Give me smart cost-saving tips, budget estimates, and an affordable itinerary.' },
  { id: 'info', label: 'Travel Info', icon: '🌤️', prompt: 'What is the best season and timing to visit, weather conditions, and visitor guidelines?' },
  { id: 'route', label: 'Route', icon: '🛣️', prompt: 'Guide me on the best travel routes, transit options, and navigation tips.' },
  { id: 'translate', label: 'Translate', icon: '🌐', prompt: 'Help me translate essential local phrases for greetings, dining, bargaining, and travel directions.' },
];

export interface ItineraryActionItem {
  id: string;
  label: string;
  icon: string;
  prompt: string;
}

export const ITINERARY_ACTIONS: ItineraryActionItem[] = [
  { id: 'optimize', label: 'Optimize Route', icon: '✨', prompt: 'Optimize the travel route and stop sequence of the current itinerary to minimize travel time between stops.' },
  { id: 'budget', label: 'Reduce Cost', icon: '💰', prompt: 'Make the current itinerary more affordable and reduce overall costs with budget-friendly alternatives.' },
  { id: 'add', label: 'Add Places', icon: '➕', prompt: 'Add more interesting cultural, scenic, and hidden gem stops to this itinerary.' },
  { id: 'remove', label: 'Remove Places', icon: '➖', prompt: 'Streamline and remove less essential places from this itinerary to create a more relaxed schedule.' },
  { id: 'family', label: 'Family Friendly', icon: '👨‍👩‍👧', prompt: 'Make this itinerary family-friendly with kid-friendly activities, comfortable transport, and relaxed pacing.' },
  { id: 'adventure', label: 'Adventure', icon: '🏕️', prompt: 'Add exciting adventure activities, scenic treks, or outdoor experiences to this itinerary.' },
  { id: 'relaxed', label: 'Relaxed Trip', icon: '😌', prompt: 'Make this a relaxed, leisurely paced trip with ample free time, scenic cafes, and sunset spots.' },
  { id: 'regenerate', label: 'Regenerate', icon: '🔄', prompt: 'Regenerate this itinerary with fresh alternative attractions and new recommendations.' },
];

export interface ConversationMemory {
  destination?: string;
  days?: number;
  budget?: string;
  travelers?: string;
  activeItinerary?: string;
  previouslyDiscussedPlaces: string[];
}

/**
 * Detects whether a message text contains an itinerary or multi-day trip plan
 */
export function isItineraryMessage(text: string): boolean {
  const lower = text.toLowerCase();
  const dayPatterns = [
    /day\s*1\s*[:\-–]/i,
    /day\s*2\s*[:\-–]/i,
    /morning\s*[:\-–]/i,
    /afternoon\s*[:\-–]/i,
    /evening\s*[:\-–]/i,
    /itinerary/i,
    /\b3-day\b/i,
    /\b2-day\b/i,
    /\bday-by-day\b/i
  ];
  let matches = 0;
  for (const pattern of dayPatterns) {
    if (pattern.test(lower)) matches++;
  }
  return matches >= 2;
}

/**
 * Identifies destinations and places mentioned in text
 */
export function extractPlacesFromText(text: string): { destinationIds: string[]; placeNames: string[] } {
  const lower = text.toLowerCase();
  const matchedIds: string[] = [];
  const placeNames: string[] = [];

  for (const d of DESTINATIONS_DATA) {
    if (lower.includes(d.name.toLowerCase()) || lower.includes(d.city.toLowerCase())) {
      if (!matchedIds.includes(d.id)) {
        matchedIds.push(d.id);
        placeNames.push(d.name);
      }
    }
  }

  // Also extract bolded place recommendations e.g. **Charminar** or **Golconda Fort**
  const boldMatches = text.match(/\*\*([^*]+)\*\*/g);
  if (boldMatches) {
    for (const match of boldMatches) {
      const clean = match.replace(/\*\*/g, '').trim();
      if (
        clean.length > 3 &&
        clean.length < 35 &&
        !['day 1', 'day 2', 'day 3', 'morning', 'afternoon', 'evening', 'budget', 'pro tip', 'timing', 'highlights'].includes(clean.toLowerCase()) &&
        !placeNames.includes(clean)
      ) {
        placeNames.push(clean);
      }
    }
  }

  return {
    destinationIds: matchedIds.slice(0, 4),
    placeNames: placeNames.slice(0, 5)
  };
}

/**
 * Detects user intent from query
 */
export function detectUserIntent(userText: string): ChatMessage['intentAction'] | undefined {
  const q = userText.toLowerCase();

  if (q.includes('plan a trip') || q.includes('plan trip') || q.includes('create itinerary') || q.includes('itinerary for')) {
    // Extract candidate place
    const match = q.match(/(?:to|for)\s+([a-zA-Z\s]+)/i);
    const place = match ? match[1].trim().split(' ')[0] : undefined;
    return {
      type: 'plan-trip',
      label: place ? `Open Planner for ${place}` : 'Open AI Trip Planner',
      icon: '🗺️',
      targetPlace: place
    };
  }

  if (q.includes('crowd') || q.includes('peak hours') || q.includes('busy') || q.includes('rush')) {
    return {
      type: 'crowd-status',
      label: 'View Live Crowd Escape',
      icon: '🛡️'
    };
  }

  if (q.includes('saved') || q.includes('bookmarks') || q.includes('favorite')) {
    return {
      type: 'view-saved',
      label: 'View Saved Places',
      icon: '❤️'
    };
  }

  if (q.includes('map') || q.includes('show on map') || q.includes('route to') || q.includes('take me to') || q.includes('directions')) {
    return {
      type: 'explore-map',
      label: 'Open Interactive Map',
      icon: '📍'
    };
  }

  return undefined;
}

/**
 * Cleans text for Text-to-Speech by stripping markdown characters, emojis, and code formatting
 */
export function cleanTextForSpeech(text: string): string {
  return text
    .replace(/[#*_`~]/g, '') // remove markdown symbols
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // remove markdown links
    .replace(/[\u{1F300}-\u{1F9FF}]/gu, '') // remove emojis
    .replace(/[\u{2600}-\u{26FF}]/gu, '')
    .replace(/[\u{2700}-\u{27BF}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Speech Synthesis Helper (Text-to-Speech)
 */
let currentUtterance: SpeechSynthesisUtterance | null = null;

export function stopSpeechSynthesis(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    currentUtterance = null;
  }
}

export function speakResponse(
  text: string,
  langOption: LanguageOption,
  onEnd: () => void,
  onError: () => void
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onError();
    return false;
  }

  try {
    stopSpeechSynthesis();

    const cleaned = cleanTextForSpeech(text);
    if (!cleaned) {
      onEnd();
      return false;
    }

    // Limit length to avoid browser TTS freezing on huge bodies
    const speakChunk = cleaned.slice(0, 1000);

    const utterance = new SpeechSynthesisUtterance(speakChunk);
    currentUtterance = utterance;

    // Pick target language tag
    const targetLang = langOption.code !== 'auto' ? langOption.speechLang : (navigator.language || 'en-US');
    utterance.lang = targetLang;
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    // Find voice matching language if available
    const voices = window.speechSynthesis.getVoices();
    if (voices && voices.length > 0) {
      const match = voices.find(v => v.lang.toLowerCase().startsWith(targetLang.slice(0, 2).toLowerCase()));
      if (match) {
        utterance.voice = match;
      }
    }

    utterance.onend = () => {
      currentUtterance = null;
      onEnd();
    };

    utterance.onerror = (e) => {
      console.warn('Speech synthesis note:', e);
      currentUtterance = null;
      onError();
    };

    window.speechSynthesis.speak(utterance);
    return true;
  } catch (err) {
    console.warn('TTS error:', err);
    onError();
    return false;
  }
}

/**
 * Web Speech Recognition Helper (Speech-to-Text)
 */
export function createSpeechRecognizer(
  langOption: LanguageOption,
  onResult: (transcript: string, isFinal: boolean) => void,
  onError: (error: string) => void,
  onEnd: () => void
): any {
  if (typeof window === 'undefined') return null;

  const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  if (!SpeechRecognition) {
    onError('Speech recognition is not supported in this browser.');
    return null;
  }

  try {
    const recognizer = new SpeechRecognition();
    recognizer.continuous = false;
    recognizer.interimResults = true;
    recognizer.maxAlternatives = 1;

    // Set recognition language
    recognizer.lang = langOption.code !== 'auto' ? langOption.speechLang : (navigator.language || 'en-US');

    recognizer.onresult = (event: any) => {
      let interim = '';
      let final = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          final += transcript;
        } else {
          interim += transcript;
        }
      }

      onResult(final || interim, Boolean(final));
    };

    recognizer.onerror = (event: any) => {
      console.info('Voice recognition event:', event.error);
      if (event.error === 'not-allowed') {
        onError('Microphone permission was denied. Please allow microphone access or continue typing.');
      } else if (event.error === 'no-speech') {
        onError('No speech detected. Please tap the microphone and speak clearly.');
      } else {
        onError('Voice input is not available right now. You can continue by typing.');
      }
    };

    recognizer.onend = () => {
      onEnd();
    };

    return recognizer;
  } catch (e: any) {
    onError('Unable to initialize voice input. You can continue by typing.');
    return null;
  }
}
