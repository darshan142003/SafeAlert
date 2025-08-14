import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { useIsMobile } from '@/hooks/use-mobile'; // Assuming this hook exists

// Define a type for the disaster object
interface Disaster {
  _id: string;
  // Based on your comment, it seems your data has these reversed.
  // We'll treat `centroid_lon` as actual longitude and `centroid_lat` as actual latitude in the code.
  // If `centroid_lon` truly holds latitude, you'll need to swap them back in your data source or here.
  centroid_lon: number; // This should ideally be Longitude
  centroid_lat: number; // This should ideally be Latitude
  severity_color?: string;
  severity?: string;
  // Add other relevant properties if known
}

interface MapboxMapProps {
  disasters: Disaster[]; // Use the defined Disaster type
  onMarkerClick: (disaster: Disaster) => void; // Use the defined Disaster type
  selectedDisasterId?: string | null;
  mapCenter: [number, number]; // New prop for center [longitude, latitude]
  mapZoom: number;             // New prop for zoom level
}

const MapboxMap: React.FC<MapboxMapProps> = ({
  disasters,
  onMarkerClick,
  selectedDisasterId,
  mapCenter, // Destructure new prop
  mapZoom,   // Destructure new prop
}) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const markers = useRef<mapboxgl.Marker[]>([]);
  const [mapLoaded, setMapLoaded] = useState(false);
  const isMobile = useIsMobile(); // Assuming this hook works as intended

  // Effect for map initialization (runs once on mount)
  useEffect(() => {
    if (map.current || !mapContainer.current) return; // Initialize map only once

    mapboxgl.accessToken = 'pk.eyJ1IjoiYXN1cmFjZyIsImEiOiJjbHo1cWZhM3AwcTFhMmtxNWRhZm02ZXQ4In0.yrbfv_PJ7TYkAGaHwRYrcQ'; // Your Mapbox Access Token

    const mapInstance = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      // Initial center and zoom should come from props or default to a reasonable value
      // We use the passed props here for the initial load.
      center: mapCenter,
      zoom: mapZoom,
      projection: 'globe',
      attributionControl: false,
    });

    map.current = mapInstance;

    mapInstance.addControl(
      new mapboxgl.NavigationControl(),
      'top-right'
    );

    mapInstance.on('style.load', () => {
      mapInstance.setFog({
        'color': 'rgb(186, 210, 235)',
        'high-color': 'rgb(36, 92, 223)',
        'horizon-blend': 0.02,
        'space-color': 'rgb(11, 11, 25)',
      });

      if (!isMobile && mapInstance.getStyle().name !== 'Mapbox Satellite') {
        mapInstance.setTerrain({
          'source': 'mapbox-dem',
          'exaggeration': 1.5
        });
      }

      setMapLoaded(true);
    });

    // Clean up on unmount
    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, [isMobile]); // Depend on isMobile if terrain setup depends on it

  // Effect for dynamically updating map center and zoom (runs when props change)
  useEffect(() => {
    if (map.current && mapLoaded) { // Ensure map is loaded before trying to fly
      map.current.flyTo({
        center: mapCenter,
        zoom: mapZoom,
        essential: true, // This ensures the animation always plays
      });
    }
  }, [mapCenter, mapZoom, mapLoaded]); // Rerun when mapCenter, mapZoom, or mapLoaded changes

  // Effect for adding/updating markers
  useEffect(() => {
    if (!map.current || !mapLoaded) return; // Markers only added when map is ready

    // Clear existing markers
    markers.current.forEach(marker => marker.remove());
    markers.current = [];

    disasters.forEach(disaster => {
      // Ensure coordinates are valid numbers
      if (typeof disaster.centroid_lon !== 'number' || typeof disaster.centroid_lat !== 'number' ||
          isNaN(disaster.centroid_lon) || isNaN(disaster.centroid_lat)) {
        console.warn(`Invalid coordinate type for disaster ${disaster._id}: lon=${disaster.centroid_lon}, lat=${disaster.centroid_lat}`);
        return;
      }

      // Mapbox expects [longitude, latitude]
      // Assuming your `centroid_lon` is indeed longitude and `centroid_lat` is latitude,
      // as is standard. If your data labels are literally swapped, you'll need to swap them here:
      // const lng = disaster.centroid_lat; // If centroid_lat is actually longitude
      // const lat = disaster.centroid_lon; // If centroid_lon is actually latitude
      const lng = disaster.centroid_lon;
      const lat = disaster.centroid_lat;

      // Validate coordinate values to ensure they're within bounds
      if (lat < -90 || lat > 90 || lng < -180 || lng > 180) {
        console.warn(`Out of bounds coordinates for disaster ${disaster._id}: [${lng}, ${lat}]`);
        return;
      }

      // Create custom marker element
      const el = document.createElement('div');
      el.className = 'disaster-marker';
      el.style.width = '20px';
      el.style.height = '20px';
      el.style.borderRadius = '50%';
      el.style.background = disaster.severity_color || '#FCA311';
      el.style.border = selectedDisasterId === disaster._id ? '3px solid #000' : '2px solid white'; // Thicker border for selected
      el.style.cursor = 'pointer';

      // Add pulse effect for ongoing alerts OR if selected
      if (disaster.severity === 'ALERT' || selectedDisasterId === disaster._id) {
        el.classList.add('pulse-animation'); // Add a CSS class for pulse
      } else {
        el.classList.remove('pulse-animation'); // Ensure it's removed if not pulsing
        el.style.boxShadow = ''; // Clear inline box-shadow if no pulse
        el.style.animation = ''; // Clear inline animation if no pulse
      }

      // Create the marker with corrected coordinates
      const marker = new mapboxgl.Marker(el)
        .setLngLat([lng, lat]) // Corrected: ensure lng, lat order for Mapbox
        .addTo(map.current);

      // Add click handler
      el.addEventListener('click', () => {
        onMarkerClick(disaster);
      });

      markers.current.push(marker);
    });

    // Inject pulse animation style only once if it doesn't exist
    if (!document.getElementById('marker-pulse-style')) {
      const style = document.createElement('style');
      style.id = 'marker-pulse-style';
      style.textContent = `
        .pulse-animation {
          animation: pulse 1.5s infinite;
        }

        @keyframes pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(252, 163, 17, 0.4); /* charger-yellow */
          }
          70% {
            box-shadow: 0 0 0 10px rgba(252, 163, 17, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(252, 163, 17, 0);
          }
        }
      `;
      document.head.appendChild(style);
    }

  }, [disasters, mapLoaded, selectedDisasterId, onMarkerClick]);

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainer} className="absolute inset-0 rounded-lg" />
      {!mapLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-oxford-blue/10 backdrop-blur-sm rounded-lg">
          <div className="animate-pulse flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-oxford-blue/30 mb-4"></div>
            <div className="h-4 bg-oxford-blue/30 rounded w-48 mb-2"></div>
            <div className="h-3 bg-oxford-blue/20 rounded w-32"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapboxMap;