// OneMap API helpers for Singapore geolocation services
// Documentation: https://www.onemap.gov.sg/docs/

const ONEMAP_BASE_URL = "https://developers.onemap.sg";

export interface OneMapSearchResult {
  SEARCHVAL: string;
  BLK_NO: string;
  ROAD_NAME: string;
  BUILDING: string;
  ADDRESS: string;
  POSTAL: string;
  X: string;
  Y: string;
  LATITUDE: string;
  LONGITUDE: string;
}

export interface OneMapCoordinates {
  lat: number;
  lng: number;
}

export interface OneMapAddress {
  address: string;
  postal?: string;
  coordinates: OneMapCoordinates;
}

/**
 * Search for addresses using OneMap API
 */
export async function searchAddress(
  query: string,
  limit: number = 10,
): Promise<OneMapSearchResult[]> {
  try {
    const params = new URLSearchParams({
      searchVal: query,
      returnGeom: "Y",
      getAddrDetails: "Y",
      pageNum: "1",
    });

    const response = await fetch(
      `${ONEMAP_BASE_URL}/commonapi/search?${params}`,
      {
        headers: {
          "User-Agent": "ClimbWhere-Web",
        },
      },
    );

    if (!response.ok) {
      throw new Error(`OneMap API error: ${response.status}`);
    }

    const data = await response.json();
    return data.results?.slice(0, limit) || [];
  } catch (error) {
    console.error("OneMap search error:", error);
    return [];
  }
}

/**
 * Convert SVY21 coordinates to WGS84 (lat/lng)
 */
export async function convertCoordinates(
  x: number,
  y: number,
): Promise<OneMapCoordinates | null> {
  try {
    const params = new URLSearchParams({
      X: x.toString(),
      Y: y.toString(),
    });

    const response = await fetch(
      `${ONEMAP_BASE_URL}/commonapi/convert/3414to4326?${params}`,
    );

    if (!response.ok) {
      throw new Error(`OneMap conversion error: ${response.status}`);
    }

    const data = await response.json();

    return {
      lat: parseFloat(data.latitude),
      lng: parseFloat(data.longitude),
    };
  } catch (error) {
    console.error("OneMap coordinate conversion error:", error);
    return null;
  }
}

/**
 * Get routing information between two points
 */
export async function getRoute(
  start: OneMapCoordinates,
  end: OneMapCoordinates,
  routeType: "walk" | "drive" | "pt" = "drive",
): Promise<any> {
  try {
    const params = new URLSearchParams({
      start: `${start.lat},${start.lng}`,
      end: `${end.lat},${end.lng}`,
      routeType,
      token: "", // You'll need to get a token from OneMap
    });

    const response = await fetch(
      `${ONEMAP_BASE_URL}/privateapi/routingsvc/route?${params}`,
    );

    if (!response.ok) {
      throw new Error(`OneMap routing error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("OneMap routing error:", error);
    return null;
  }
}

/**
 * Calculate distance between two coordinates (Haversine formula)
 */
export function calculateDistance(
  point1: OneMapCoordinates,
  point2: OneMapCoordinates,
): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (point2.lat - point1.lat) * (Math.PI / 180);
  const dLng = (point2.lng - point1.lng) * (Math.PI / 180);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(point1.lat * (Math.PI / 180)) *
      Math.cos(point2.lat * (Math.PI / 180)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return Math.round(distance * 100) / 100; // Round to 2 decimal places
}

/**
 * Get user's current location (browser geolocation)
 */
export function getCurrentLocation(): Promise<OneMapCoordinates> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation not supported"));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => {
        reject(error);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes
      },
    );
  });
}

/**
 * Format OneMap search result to a standardized address format
 */
export function formatOneMapAddress(result: OneMapSearchResult): OneMapAddress {
  return {
    address: result.ADDRESS || `${result.BLK_NO} ${result.ROAD_NAME}`.trim(),
    postal: result.POSTAL,
    coordinates: {
      lat: parseFloat(result.LATITUDE),
      lng: parseFloat(result.LONGITUDE),
    },
  };
}
