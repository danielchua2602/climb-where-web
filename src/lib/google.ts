// Google Places API helpers for climbing gym data
// Documentation: https://developers.google.com/maps/documentation/places/web-service

const GOOGLE_PLACES_API_KEY =
  process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY || "";
const PLACES_BASE_URL = "https://maps.googleapis.com/maps/api/place";

export interface GooglePlacePhoto {
  height: number;
  width: number;
  photo_reference: string;
}

export interface GooglePlaceReview {
  author_name: string;
  author_url?: string;
  language: string;
  profile_photo_url?: string;
  rating: number;
  relative_time_description: string;
  text: string;
  time: number;
}

export interface GooglePlaceDetails {
  place_id: string;
  name: string;
  formatted_address: string;
  formatted_phone_number?: string;
  website?: string;
  rating?: number;
  user_ratings_total?: number;
  price_level?: number;
  opening_hours?: {
    open_now: boolean;
    periods: Array<{
      close: { day: number; time: string };
      open: { day: number; time: string };
    }>;
    weekday_text: string[];
  };
  geometry: {
    location: {
      lat: number;
      lng: number;
    };
  };
  photos?: GooglePlacePhoto[];
  reviews?: GooglePlaceReview[];
  types: string[];
}

export interface GooglePlaceSearchResult {
  place_id: string;
  name: string;
  vicinity: string;
  rating?: number;
  user_ratings_total?: number;
  geometry: {
    location: {
      lat: number;
      lng: number;
    };
  };
  photos?: GooglePlacePhoto[];
  types: string[];
  price_level?: number;
}

/**
 * Search for climbing gyms near a location
 */
export async function searchClimbingGyms(
  lat: number,
  lng: number,
  radius: number = 10000, // 10km radius
): Promise<GooglePlaceSearchResult[]> {
  try {
    const params = new URLSearchParams({
      location: `${lat},${lng}`,
      radius: radius.toString(),
      keyword: "climbing gym rock climbing bouldering",
      type: "gym",
      key: GOOGLE_PLACES_API_KEY,
    });

    const response = await fetch(
      `${PLACES_BASE_URL}/nearbysearch/json?${params}`,
    );

    if (!response.ok) {
      throw new Error(`Google Places API error: ${response.status}`);
    }

    const data = await response.json();

    if (data.status !== "OK" && data.status !== "ZERO_RESULTS") {
      throw new Error(`Google Places API error: ${data.status}`);
    }

    return data.results || [];
  } catch (error) {
    console.error("Google Places search error:", error);
    return [];
  }
}

/**
 * Get detailed information about a specific place
 */
export async function getPlaceDetails(
  placeId: string,
): Promise<GooglePlaceDetails | null> {
  try {
    const fields = [
      "place_id",
      "name",
      "formatted_address",
      "formatted_phone_number",
      "website",
      "rating",
      "user_ratings_total",
      "price_level",
      "opening_hours",
      "geometry",
      "photos",
      "reviews",
      "types",
    ].join(",");

    const params = new URLSearchParams({
      place_id: placeId,
      fields,
      key: GOOGLE_PLACES_API_KEY,
    });

    const response = await fetch(`${PLACES_BASE_URL}/details/json?${params}`);

    if (!response.ok) {
      throw new Error(`Google Places API error: ${response.status}`);
    }

    const data = await response.json();

    if (data.status !== "OK") {
      throw new Error(`Google Places API error: ${data.status}`);
    }

    return data.result;
  } catch (error) {
    console.error("Google Places details error:", error);
    return null;
  }
}

/**
 * Get photo URL from photo reference
 */
export function getPhotoUrl(
  photoReference: string,
  maxWidth: number = 400,
  maxHeight?: number,
): string {
  const params = new URLSearchParams({
    photo_reference: photoReference,
    maxwidth: maxWidth.toString(),
    key: GOOGLE_PLACES_API_KEY,
  });

  if (maxHeight) {
    params.append("maxheight", maxHeight.toString());
  }

  return `${PLACES_BASE_URL}/photo?${params}`;
}

/**
 * Search for places by text query
 */
export async function searchPlacesByText(
  query: string,
  location?: { lat: number; lng: number },
  radius?: number,
): Promise<GooglePlaceSearchResult[]> {
  try {
    const params = new URLSearchParams({
      query: `${query} climbing gym`,
      key: GOOGLE_PLACES_API_KEY,
    });

    if (location) {
      params.append("location", `${location.lat},${location.lng}`);
    }

    if (radius) {
      params.append("radius", radius.toString());
    }

    const response = await fetch(
      `${PLACES_BASE_URL}/textsearch/json?${params}`,
    );

    if (!response.ok) {
      throw new Error(`Google Places API error: ${response.status}`);
    }

    const data = await response.json();

    if (data.status !== "OK" && data.status !== "ZERO_RESULTS") {
      throw new Error(`Google Places API error: ${data.status}`);
    }

    return data.results || [];
  } catch (error) {
    console.error("Google Places text search error:", error);
    return [];
  }
}

/**
 * Check if API key is configured
 */
export function isGooglePlacesConfigured(): boolean {
  return Boolean(GOOGLE_PLACES_API_KEY);
}

/**
 * Extract climbing-related features from place types and other data
 */
export function extractClimbingFeatures(
  place: GooglePlaceDetails | GooglePlaceSearchResult,
): string[] {
  const features: string[] = [];

  // Based on place types
  if (place.types.includes("gym")) features.push("Gym Equipment");
  if (place.types.includes("health")) features.push("Fitness Center");

  // Based on name/description analysis
  const name = place.name.toLowerCase();
  if (name.includes("boulder")) features.push("Bouldering");
  if (name.includes("climb")) features.push("Climbing Wall");
  if (name.includes("rope")) features.push("Rope Climbing");
  if (name.includes("auto belay")) features.push("Auto Belay");
  if (name.includes("kid") || name.includes("child"))
    features.push("Kids Area");
  if (name.includes("cafe") || name.includes("coffee")) features.push("Cafe");

  // Default features for climbing gyms
  if (features.length === 0) {
    features.push("Climbing Wall", "Safety Equipment");
  }

  return features;
}

/**
 * Cache key generator for place data
 */
export function generateCacheKey(placeId: string): string {
  return `google_place_${placeId}`;
}

/**
 * Rate limit helper - basic implementation
 */
export class RateLimiter {
  private requests: number[] = [];
  private readonly maxRequests: number;
  private readonly timeWindow: number;

  constructor(maxRequests: number = 100, timeWindowMs: number = 60000) {
    this.maxRequests = maxRequests;
    this.timeWindow = timeWindowMs;
  }

  canMakeRequest(): boolean {
    const now = Date.now();

    // Remove old requests outside time window
    this.requests = this.requests.filter(
      (time) => now - time < this.timeWindow,
    );

    if (this.requests.length >= this.maxRequests) {
      return false;
    }

    this.requests.push(now);
    return true;
  }

  getTimeUntilNextRequest(): number {
    if (this.requests.length < this.maxRequests) return 0;

    const oldestRequest = Math.min(...this.requests);
    return oldestRequest + this.timeWindow - Date.now();
  }
}
