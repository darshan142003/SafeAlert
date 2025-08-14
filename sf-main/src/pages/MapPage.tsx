import React, { useEffect, useState, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Info, BarChart3, Loader2, LocateFixed, Globe } from "lucide-react";
import { useSearchParams, Link } from "react-router-dom";
import MapboxMap from "@/components/MapboxMap";
import { useToast } from "@/hooks/use-toast";

interface Alert {
  _id: string;
  alert_source: string;
  area_description: string;
  centroid_lat: number; // This is Latitude
  centroid_lon: number; // This is Longitude
  created_at: string;
  disaster_type: string;
  effective_end_time: string;
  effective_start_time: string;
  severity: string;
  severity_color: string;
  severity_level: string;
  warning_message: string;
}

// NOTE: No longer need OpenCage API Key
// const OPEN_CAGE_API_KEY = 'YOUR_OPENCAGE_API_KEY'; // Replace with your actual OpenCage API key

const CACHE_DURATION_MS = 15 * 24 * 60 * 60 * 1000; // 15 days in milliseconds

// Define default map view for India
const DEFAULT_INDIA_CENTER: [number, number] = [78.9629, 20.5937]; // Longitude, Latitude for center of India
const DEFAULT_INDIA_ZOOM = 3; // Adjusted zoom slightly for better initial view of India

// Approximate centers and zoom levels for Indian states (add more as needed)
// These are rough estimates and can be refined for better accuracy.
const STATE_MAP_VIEWS: { [key: string]: { center: [number, number]; zoom: number } } = {
  "andhra_pradesh": { center: [79.7400, 15.9129], zoom: 6.5 },
  "arunachal_pradesh": { center: [94.7278, 28.2180], zoom: 6.5 },
  "assam": { center: [92.9376, 26.2006], zoom: 6.5 },
  "bihar": { center: [85.3131, 25.0961], zoom: 6.5 },
  "chhattisgarh": { center: [81.8661, 21.2787], zoom: 6.5 },
  "goa": { center: [74.1240, 15.2993], zoom: 9 }, // Smaller state, higher zoom
  "gujarat": { center: [71.1924, 22.2587], zoom: 6 },
  "haryana": { center: [76.0856, 29.0588], zoom: 7 },
  "himachal_pradesh": { center: [77.1734, 31.1048], zoom: 7 },
  "jharkhand": { center: [85.2799, 23.6102], zoom: 7 },
  "karnataka": { center: [76.9216, 14.7270], zoom: 6 },
  "kerala": { center: [76.2711, 10.8505], zoom: 7 },
  "madhya_pradesh": { center: [78.6569, 22.9734], zoom: 5.5 },
  "maharashtra": { center: [75.7139, 19.7515], zoom: 6 }, // Pune is in Maharashtra
  "manipur": { center: [93.9063, 24.6637], zoom: 7 },
  "meghalaya": { center: [91.8336, 25.4670], zoom: 7 },
  "mizoram": { center: [92.9376, 23.1645], zoom: 7 },
  "nagaland": {center:[94.5624, 26.1584], zoom: 7 },
  "odisha": { center: [85.0985, 20.9517], zoom: 6 },
  "punjab": { center: [75.3412, 30.7333], zoom: 7 },
  "rajasthan": { center: [73.5350, 27.0238], zoom: 5.5 },
  "sikkim": { center: [88.5122, 27.5330], zoom: 8 },
  "tamil_nadu": { center: [78.6569, 11.1271], zoom: 6 },
  "telangana": { center: [79.0193, 18.1124], zoom: 6.5 },
  "tripura": { center: [91.9882, 23.9408], zoom: 8 },
  "uttar_pradesh": { center: [80.9462, 26.8467], zoom: 6 },
  "uttarakhand": { center: [79.0193, 30.0668], zoom: 7 },
  "west_bengal": { center: [87.6855, 22.9868], zoom: 6.5 },
  "andaman_and_nicobar_islands": { center: [92.6586, 11.7401], zoom: 6 },
  "chandigarh": { center: [76.7794, 30.7350], zoom: 10 },
  "dadra_and_nagar_haveli_and_daman_and_diu": { center: [72.8333, 20.4000], zoom: 9 },
  "delhi": { center: [77.1025, 28.7041], zoom: 9 },
  "jammu_and_kashmir": { center: [76.5762, 33.7782], zoom: 6 }, // Note: This includes Ladakh in older representations
  "ladakh": { center: [77.5619, 34.1526], zoom: 6 },
  "lakshadweep": { center: [73.7088, 10.5667], zoom: 8 },
  "puducherry": { center: [79.8083, 11.9160], zoom: 9 },
};


const DisasterMap = () => {
  const [searchParams] = useSearchParams();
  const disasterId = searchParams.get("disaster");
  const [disasters, setDisasters] = useState<Alert[]>([]); // All disasters fetched from API
  const [filteredDisasters, setFilteredDisasters] = useState<Alert[]>([]); // Disasters to display (filtered or all)
  const [selectedDisaster, setSelectedDisaster] = useState<Alert | null>(null);
  const [loading, setLoading] = useState(true);
  const [userState, setUserState] = useState<string | null>(null);
  const [isFilteringByState, setIsFilteringByState] = useState(false); // Manages loading state for the button

  // State for map center and zoom, initialized to India view
  const [currentMapCenter, setCurrentMapCenter] = useState<[number, number]>(DEFAULT_INDIA_CENTER);
  const [currentMapZoom, setCurrentMapZoom] = useState<number>(DEFAULT_INDIA_ZOOM);

  const { toast } = useToast();

  // Function to fetch alerts
  const fetchAlerts = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:3010/api/getAlerts');

      if (!response.ok) {
        throw new Error('Failed to fetch alerts');
      }

      const data: Alert[] = await response.json();
      setDisasters(data); // Store all fetched disasters
      setFilteredDisasters(data); // Initially display all disasters
      setUserState(null); // Clear any active state filter when fresh data is loaded

      // Reset map to India view on new data fetch
      setCurrentMapCenter(DEFAULT_INDIA_CENTER);
      setCurrentMapZoom(DEFAULT_INDIA_ZOOM);

      if (disasterId) {
        const disaster = data.find((d: Alert) => d._id === disasterId);
        if (disaster) {
          setSelectedDisaster(disaster);
          // If a specific disaster ID is in the URL, zoom to it
          // Ensure correct order: [longitude, latitude]
          setCurrentMapCenter([disaster.centroid_lon, disaster.centroid_lat]);
          setCurrentMapZoom(9); // A good zoom level for a single alert
        }
      }
    } catch (error) {
      console.error("Error fetching disasters:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to load disaster alerts. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  }, [disasterId, toast]);

  useEffect(() => {
    fetchAlerts();
  }, [fetchAlerts]);

  // Helper to format state name for lookup in STATE_MAP_VIEWS
  const formatStateName = (name: string): string => {
    return name.toLowerCase().replace(/\s+/g, '_');
  };

  // Function to get user's state
  const getUserState = useCallback(async () => {
    setIsFilteringByState(true); // Start loading state for the button

    const cachedStateData = sessionStorage.getItem('userLocationCache');

    if (cachedStateData) {
      try {
        const { state, timestamp } = JSON.parse(cachedStateData);
        const now = Date.now();

        if (now - timestamp < CACHE_DURATION_MS) {
          // Cache is still valid
          setUserState(state);
          toast({
            title: "Location Found (Cached)",
            description: `Filtering alerts for ${state}.`,
          });
          setIsFilteringByState(false); // Reset loading state here for valid cache hit
          return state; // Return immediately if cache is valid
        } else {
          // Cache expired, remove it
          sessionStorage.removeItem('userLocationCache');
          console.log("User location cache expired, fetching new location.");
        }
      } catch (e) {
        console.error("Error parsing cached user location:", e);
        sessionStorage.removeItem('userLocationCache'); // Clear invalid cache
      }
    }

    // If cache is invalid or not present, proceed to fetch
    try {
      // 1. Get approximate IP address from Ipify
      const ipifyResponse = await fetch('https://api.ipify.org?format=json');
      if (!ipifyResponse.ok) {
        throw new Error(`Failed to fetch IP address: ${ipifyResponse.status}`);
      }
      const ipData = await ipifyResponse.json();
      const ipAddress = ipData.ip;

      if (!ipAddress) {
        throw new Error('Could not get IP address from Ipify.');
      }

      // 2. Lookup IP details using ipwho.is (HTTPS supported)
      const ipwhoisResponse = await fetch(`https://ipwho.is/${ipAddress}`); // HTTPS is default and supported
      if (!ipwhoisResponse.ok) {
        const errorText = await ipwhoisResponse.text();
        throw new Error(`Failed to lookup IP location with ipwho.is: ${ipwhoisResponse.status} - ${errorText}`);
      }
      const ipwhoisData = await ipwhoisResponse.json();

      if (ipwhoisData.success && ipwhoisData.country_code === 'IN' && ipwhoisData.region) {
        const state = ipwhoisData.region;
        setUserState(state);
        // Store with timestamp
        sessionStorage.setItem('userLocationCache', JSON.stringify({ state, timestamp: Date.now() }));
        toast({
          title: "Location Found",
          description: `Filtering alerts for ${state}.`,
        });
        setIsFilteringByState(false); // Reset loading state on success
        return state;
      } else if (!ipwhoisData.success) {
        throw new Error(`IPWHOIS API reported failure: ${ipwhoisData.message || 'Unknown error'}`);
      } else if (ipwhoisData.country_code !== 'IN') {
        toast({
          variant: "default", // Changed from 'warning' to 'default'
          title: "Location Outside India",
          description: "Your IP is not in India. Showing all alerts.",
        });
        setIsFilteringByState(false);
        return null;
      } else {
        toast({
          variant: "destructive",
          title: "Location Error",
          description: "Could not determine your state from IP lookup. Showing all alerts.",
        });
        setIsFilteringByState(false); // Reset loading state on specific error
        return null;
      }
    } catch (error) {
      console.error("Error getting user's state:", error);
      toast({
        variant: "destructive",
        title: "Location Error",
        description: `Failed to determine your location: ${error instanceof Error ? error.message : String(error)}. Showing all alerts.`,
      });
      setIsFilteringByState(false); // Ensure loading state is reset on any error
      return null;
    }
  }, [toast]);

  // Handle "Filter by My State" button click
  const handleFilterByState = async () => {
    if (!isFilteringByState) { // Only attempt to filter if not already locating
      const state = await getUserState();
      if (state) {
        const formattedState = formatStateName(state); // Format the state name for lookup
        const newFilteredDisasters = disasters.filter(disaster =>
          // Match the area_description with the raw state name from ipwho.is
          disaster.area_description.toLowerCase().includes(state.toLowerCase())
        );
        setFilteredDisasters(newFilteredDisasters);

        // Zoom to the state if its view is defined using the formatted name
        const stateView = STATE_MAP_VIEWS[formattedState];
        if (stateView) {
          setCurrentMapCenter(stateView.center);
          setCurrentMapZoom(stateView.zoom);
        } else {
          // If state not found in our predefined views, zoom to a general India view
          setCurrentMapCenter(DEFAULT_INDIA_CENTER);
          setCurrentMapZoom(DEFAULT_INDIA_ZOOM);
          toast({
            title: "Map Zoom",
            description: `Could not find specific map view for ${state}. Showing India.`,
            // Fix: Changed 'warning' to 'default' as per ToastProps variant type
            variant: "default"
          });
        }
      } else {
        // If state not found or error, revert to showing all disasters and India map
        setFilteredDisasters(disasters);
        setCurrentMapCenter(DEFAULT_INDIA_CENTER);
        setCurrentMapZoom(DEFAULT_INDIA_ZOOM);
      }
    }
  };

  // Handle "Show All Alerts" button click
  const handleShowAllAlerts = () => {
    setFilteredDisasters(disasters); // Reset to show all original disasters
    setUserState(null); // Clear user state filter
    setCurrentMapCenter(DEFAULT_INDIA_CENTER); // Zoom back to India
    setCurrentMapZoom(DEFAULT_INDIA_ZOOM);     // Zoom back to India
    toast({
      title: "Showing All Alerts",
      description: "All active disaster alerts are now displayed.",
    });
  };

  const handleMarkerClick = (disaster: Alert) => {
    setSelectedDisaster(disaster);
    // When a marker is clicked, pan to its location, but don't change zoom drastically
    setCurrentMapCenter([disaster.centroid_lon, disaster.centroid_lat]); // Use correct lng, lat
    // You can also adjust zoom here if you want to zoom in more on clicked markers
    setCurrentMapZoom(prevZoom => Math.max(prevZoom, 7)); // Ensure at least zoom level 7
  };

  const getSeverityText = (severity: string) => {
    switch (severity) {
      case "WARNING":
        return "Extreme";
      case "ALERT":
        return "Severe";
      case "WATCH":
        return "Significant";
      default:
        return "Minor";
    }
  };

  const getSeverityColor = (severity: string, color?: string) => {
    if (color) {
      return `bg-${color}-500`;
    }

    switch (severity) {
      case "WARNING":
        return "bg-red-600";
      case "ALERT":
        return "bg-red-500";
      case "WATCH":
        return "bg-orange-500";
      default:
        return "bg-yellow-400";
    }
  };

  return (
    <div className="min-h-screen bg-platinum pb-16">
      <div className="bg-oxford-blue text-platinum py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Disaster Alert Map</h1>
          <p className="text-lg opacity-90 max-w-3xl">
            View current natural disaster alerts and warnings from around the world.
            Click on any marker to see detailed information.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-4 bg-oxford-blue/10 border-b border-oxford-blue/20 flex justify-between items-center">
            <div className="flex items-center">
              <AlertTriangle className="text-charger-yellow h-5 w-5 mr-2" />
              <h2 className="text-lg font-medium text-oxford-blue">Active Alerts</h2>
            </div>
            {/* Buttons for filtering */}
            <div className="flex space-x-2">
              <Button
                onClick={handleFilterByState}
                className="bg-oxford-blue hover:bg-oxford-blue/80 text-white"
                disabled={isFilteringByState} // Disable button while loading
              >
                {isFilteringByState ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Locating...
                  </>
                ) : (
                  <>
                    <LocateFixed className="mr-2 h-4 w-4" />
                    Filter by My State
                  </>
                )}
              </Button>
              <Button
                onClick={handleShowAllAlerts}
                variant="outline"
                className="border-oxford-blue text-oxford-blue hover:bg-oxford-blue/10"
              >
                <Globe className="mr-2 h-4 w-4" />
                Show All Alerts
              </Button>
            </div>
          </div>

          {loading ? (
            <div className="h-[500px] flex items-center justify-center">
              <div className="animate-pulse flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-oxford-blue/30 mb-4"></div>
                <div className="h-4 bg-oxford-blue/30 rounded w-48 mb-2"></div>
                <div className="h-3 bg-oxford-blue/20 rounded w-32"></div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3">
              {/* Mapbox Map */}
              <div className="lg:col-span-2 h-[500px] bg-oxford-blue/5 relative border-r border-oxford-blue/10">
                <MapboxMap
                  disasters={filteredDisasters} // Pass filtered disasters to the map
                  onMarkerClick={handleMarkerClick}
                  selectedDisasterId={selectedDisaster?._id}
                  mapCenter={currentMapCenter} // Pass center to map
                  mapZoom={currentMapZoom}     // Pass zoom to map
                />
              </div>

              {/* Disaster List */}
              <div className="h-[500px] overflow-y-auto">
                {filteredDisasters.length === 0 && userState ? (
                  <div className="p-8 text-center text-gray-500">
                    <Info className="mx-auto h-10 w-10 text-gray-400 mb-3" />
                    <p>No active alerts found in {userState} at this time.</p>
                    <Button onClick={handleShowAllAlerts} className="mt-4">
                      Show All Alerts
                    </Button>
                  </div>
                ) : filteredDisasters.length === 0 && !userState ? (
                  <div className="p-8 text-center text-gray-500">
                    <AlertTriangle className="mx-auto h-10 w-10 text-gray-400 mb-3" />
                    <p>No active alerts at this time.</p>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-200">
                    {filteredDisasters.map((disaster) => (
                      <div
                        key={disaster._id}
                        className={`p-4 cursor-pointer hover:bg-oxford-blue/5 transition-colors ${
                          selectedDisaster?._id === disaster._id ? "bg-oxford-blue/10" : ""
                        }`}
                        onClick={() => handleMarkerClick(disaster)}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-medium text-oxford-blue">
                            {disaster.disaster_type}
                          </h3>
                          <span
                            className={`text-xs px-2 py-1 rounded ${
                              disaster.severity === "ALERT"
                                ? "bg-red-100 text-red-800"
                                : disaster.severity === "WATCH"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-green-100 text-green-800"
                            }`}
                          >
                            {disaster.severity}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{disaster.area_description}</p>
                        <div className="flex items-center text-xs text-gray-500">
                          <span
                            className={`w-2 h-2 rounded-full mr-1`}
                            style={{ backgroundColor: disaster.severity_color || '#FCA311' }}
                          ></span>
                          <span>Severity: {getSeverityText(disaster.severity_level)}</span> {/* Changed here */}
                          <span className="mx-2">•</span>
                          {/* Display Date with validation */}
                          <span>
                            {(() => {
                              const date = new Date(disaster.created_at);
                              return !isNaN(date.getTime()) ? date.toLocaleDateString() : 'Date Unavailable';
                            })()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Selected Disaster Details */}
        {selectedDisaster && (
          <Card className="mt-8 border border-oxford-blue/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-oxford-blue">
                  {selectedDisaster.disaster_type}
                </h2>
                <span
                  className={`px-3 py-1 text-sm rounded-full ${
                    selectedDisaster.severity === "ALERT"
                      ? "bg-red-100 text-red-800"
                      : selectedDisaster.severity === "WATCH"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-green-100 text-green-800"
                  }`}
                >
                  {selectedDisaster.severity}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-oxford-blue/5 p-4 rounded-lg">
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Location</h3>
                  <p className="text-oxford-blue font-medium">{selectedDisaster.area_description}</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Source: {selectedDisaster.alert_source}
                  </p>
                </div>

                <div className="bg-oxford-blue/5 p-4 rounded-lg">
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Status</h3>
                  <div className="flex items-center">
                    <span
                      className="w-3 h-3 rounded-full mr-2"
                      style={{ backgroundColor: selectedDisaster.severity_color || '#FCA311' }}
                    ></span>
                    <span className="text-oxford-blue font-medium">
                      {selectedDisaster.severity_level}
                    </span>
                  </div>
                </div>

                <div className="bg-oxford-blue/5 p-4 rounded-lg">
                  <h3 className="text-sm font-medium text-gray-500 mb-1">Active Period</h3>
                  {/* Display Start Date with validation and IST removal */}
                  <p className="text-oxford-blue font-medium">
                    From: {(() => {
                      // Remove ' IST' before parsing
                      const dateString = selectedDisaster.effective_start_time.replace(' IST', '');
                      const date = new Date(dateString);
                      return !isNaN(date.getTime()) ? date.toLocaleString() : 'Date Unavailable';
                    })()}
                  </p>
                  {/* Display End Date with validation and IST removal */}
                  <p className="text-sm text-gray-600 mt-1">
                    To: {(() => {
                      // Remove ' IST' before parsing
                      const dateString = selectedDisaster.effective_end_time.replace(' IST', '');
                      const date = new Date(dateString);
                      return !isNaN(date.getTime()) ? date.toLocaleString() : 'Date Unavailable';
                    })()}
                  </p>
                </div>
              </div>

              <div className="bg-oxford-blue/5 p-4 rounded-lg mb-6">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Warning Message</h3>
                <p className="text-oxford-blue">{selectedDisaster.warning_message}</p>
              </div>

              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                <Button asChild variant="outline" className="border-oxford-blue text-oxford-blue hover:bg-oxford-blue/10">
                  <Link to={`/prediction?type=${selectedDisaster.disaster_type}`}>
                    <BarChart3 className="mr-2 h-4 w-4" />
                    View Predictions
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default DisasterMap;