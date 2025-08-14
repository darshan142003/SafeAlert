
/**
 * Map utility functions for the application
 */

// Default map center coordinates for India
export const INDIA_CENTER = {
  lat: 20.5937,
  lng: 78.9629
};

// Default zoom level for country view
export const COUNTRY_ZOOM = 5;

// Default zoom level for city view
export const CITY_ZOOM = 10;

// Function to validate coordinates
export const isValidCoordinate = (lat: number, lng: number): boolean => {
  return lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
};

// Get the severity color based on level
export const getSeverityColor = (level: number): string => {
  switch (level) {
    case 5:
      return '#DC2626'; // Red 600
    case 4:
      return '#EF4444'; // Red 500
    case 3:
      return '#F97316'; // Orange 500
    case 2:
      return '#EAB308'; // Yellow 500
    default:
      return '#FACC15'; // Yellow 400
  }
};

// Format coordinates for display
export const formatCoordinates = (lat: number, lng: number): string => {
  return `${lat.toFixed(4)}°, ${lng.toFixed(4)}°`;
};

// Calculate distance between two points in km (Haversine formula)
export const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number => {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d;
};

// Convert degrees to radians
const deg2rad = (deg: number): number => {
  return deg * (Math.PI / 180);
};
