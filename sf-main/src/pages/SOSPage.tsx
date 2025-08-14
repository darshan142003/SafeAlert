
import React, { useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Phone, CheckCircle2, MapPin } from "lucide-react";
import { toast } from "sonner";

type LocationData = {
  lat: number | null;
  lon: number | null;
  address: string;
};

const SERVICE_OPTIONS = [
  { key: "fire", label: "Fire" },
  { key: "rescue", label: "Rescue" },
  { key: "flood", label: "Flood Relief" },
  { key: "medical", label: "Medical Relief" },
];

const SOSPage = () => {
  // Using a simple two-step flow: "sos" for the main screen and "confirmation" after a successful submission.
  const [step, setStep] = useState<"sos" | "confirmation">("sos");
  const [locationData, setLocationData] = useState<LocationData>({
    lat: null,
    lon: null,
    address: "",
  });
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  // Toggle service selection
  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  };

  // Get user's precise location using Geolocation API and OpenCage for reverse geocoding.
  const getLocation = async () => {
    setLoadingLocation(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          // Replace with your actual OpenCage API key.
          const apiKey = "d134856e27b24cceb2adfc1ff594c842";
          try {
            const response = await axios.get(
              `https://api.opencagedata.com/geocode/v1/json?q=${lat}+${lon}&key=${apiKey}`
            );
            const place =
              response.data.results[0]?.formatted ||
              `Lat: ${lat.toFixed(6)}, Lon: ${lon.toFixed(6)}`;
            setLocationData({ lat, lon, address: place });
            toast.success("Location detected successfully");
          } catch (error) {
            console.error("Error during reverse geocoding:", error);
            setLocationData({
              lat,
              lon,
              address: `Lat: ${lat.toFixed(6)}, Lon: ${lon.toFixed(6)}`,
            });
            toast.success("Location detected (reverse geocoding failed)");
          }
          setLoadingLocation(false);
        },
        async (error) => {
          console.error("Geolocation error:", error);
          toast.error("Unable to get precise location. You may try IP-based lookup.");
          setLoadingLocation(false);
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      toast.error("Geolocation is not supported by this browser.");
      setLoadingLocation(false);
    }
  };

  // Fallback: Get approximate location based on the user's IP address.
  const getLocationByIP = async () => {
    setLoadingLocation(true);
    try {
      const ipResponse = await axios.get("https://api.ipify.org?format=json");
      const ip = ipResponse.data.ip;
      const locationResponse = await axios.get(`https://ipwho.is/${ip}`);
      if (locationResponse.data.success) {
        const { latitude, longitude, city } = locationResponse.data;
        setLocationData({
          lat: latitude,
          lon: longitude,
          address:
            city ||
            `Lat: ${latitude.toFixed(6)}, Lon: ${longitude.toFixed(6)}`,
        });
        toast.success("Location detected using IP");
      } else {
        setLocationData({ lat: null, lon: null, address: "Unknown Location" });
        toast.error("Unable to determine location from IP");
      }
    } catch (error) {
      console.error("Error fetching IP-based location:", error);
      setLocationData({ lat: null, lon: null, address: "Unknown Location" });
      toast.error("Unable to determine location from IP");
    } finally {
      setLoadingLocation(false);
    }
  };

  // Send SOS alert for each selected service
  const onSendSOS = async () => {
    if (!locationData.lat || !locationData.lon) {
      toast.error("Location Unavailable: Please get your location first.");
      return;
    }
    if (selectedServices.length === 0) {
      toast.error("Please select at least one service.");
      return;
    }
    setSubmitting(true);
    try {
      const payloads = selectedServices.map((service) => {
        const label =
          SERVICE_OPTIONS.find((s) => s.key === service)?.label || service;
        const message = `${label} needed at location: ${locationData.address} (Latitude: ${locationData.lat.toFixed(
          6
        )}, Longitude: ${locationData.lon.toFixed(6)})`;
        return {
          service,
          status: "processing",
          lat: locationData.lat,
          lon: locationData.lon,
          address: locationData.address,
          message,
          ip: "", // Add IP here if required.
          userDetails: {
            name: null,
            phone: null,
          },
        };
      });
      const responses = await Promise.all(
        payloads.map((payload) =>
          axios
            .post("http://localhost:3010/api/sos", payload)
            .then((res) => res.data)
        )
      );
      const allSuccess = responses.every(
        (res) => res.sos && res.sos.length > 0
      );
      if (allSuccess) {
        // Use the reference ID from the first response as an example.
        setReferenceId(responses[0].sos[0]._id || null);
        toast.success("SOS Alert Sent: Emergency services have been notified.");
        setStep("confirmation");
      } else {
        const errorResponse = responses.find((res) => !res.success);
        toast.error(
          errorResponse?.message ||
            "Failed to send SOS. Please try again later."
        );
      }
    } catch (error) {
      console.error("Error submitting SOS:", error);
      toast.error("Failed to send SOS. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  // Initiate a phone call (using India's emergency number 112)
  const handleCallEmergency = () => {
    window.location.href = "tel:112";
  };

  // Render Emergency Helpline Numbers section
  const renderHelplines = () => (
    <div className="bg-gray-800 text-gray-100 p-4 md:p-6 rounded-lg mb-6">
      <h2 className="text-xl font-semibold mb-3 flex items-center">
        <Phone className="h-5 w-5 mr-2" />
        Emergency Helplines (India)
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gray-800/30 p-3 rounded-md">
          <div className="font-medium mb-1">General Emergency (112)</div>
          <div className="text-2xl font-bold">112</div>
        </div>
        <div className="bg-gray-800/30 p-3 rounded-md">
          <div className="font-medium mb-1">Fire Services (101)</div>
          <div className="text-2xl font-bold">101</div>
        </div>
        <div className="bg-gray-800/30 p-3 rounded-md">
          <div className="font-medium mb-1">Ambulance (102)</div>
          <div className="text-2xl font-bold">102</div>
        </div>
        <div className="bg-gray-800/30 p-3 rounded-md">
          <div className="font-medium mb-1">Disaster Mgmt (108)</div>
          <div className="text-2xl font-bold">108</div>
        </div>
      </div>
    </div>
  );

  const renderSOSForm = () => {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {renderHelplines()}
        <div className="bg-white rounded-lg border p-6 md:p-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
            Send SOS Alert
          </h1>
          <p className="text-gray-600 mb-6">
            Get your location and notify emergency services.
          </p>
          <div className="space-y-6">
            <div className="flex flex-col gap-4">
              {/* Location Buttons Row */}
              <div className="flex items-center gap-3">
                <Button
                  onClick={getLocation}
                  disabled={loadingLocation}
                  className="bg-blue-600 text-white"
                >
                  {loadingLocation ? "Getting Location..." : "Get My Location"}
                </Button>
                <Button
                  onClick={getLocationByIP}
                  disabled={loadingLocation}
                  className="bg-blue-600 text-white"
                >
                  Use IP-based Location
                </Button>
              </div>
  
              {/* Call Button Row */}
              <div className="flex items-center gap-3">
                <Button onClick={handleCallEmergency} className="bg-gray-800 text-white">
                  <Phone className="mr-2 h-5 w-5" />
                  Call Emergency Services
                </Button>
              </div>
  
              {/* Location Display */}
              {locationData.lat && locationData.lon && (
                <div className="p-4 bg-gray-50 border rounded-md flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-gray-600" />
                  <div>
                    <p className="text-sm text-gray-700">
                      <strong>Coordinates:</strong> Latitude: {locationData.lat.toFixed(6)}, Longitude: {locationData.lon.toFixed(6)}
                    </p>
                    <p className="text-sm text-gray-700">
                      <strong>Location:</strong> {locationData.address}
                    </p>
                  </div>
                </div>
              )}
            </div>
  
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-3">
                Select Services
              </h2>
              <div className="flex flex-wrap gap-4">
                {SERVICE_OPTIONS.map((service) => (
                  <Button
                    key={service.key}
                    onClick={() => toggleService(service.key)}
                    className={`px-4 py-2 border rounded transition-colors ${
                      selectedServices.includes(service.key)
                        ? "bg-red-600 text-white border-red-600"
                        : "bg-white text-gray-800 border-gray-400"
                    }`}
                  >
                    {service.label}
                  </Button>
                ))}
              </div>
            </div>
  
            <Button
              onClick={onSendSOS}
              disabled={submitting}
              className="w-full bg-red-600 text-white py-4 text-lg"
            >
              {submitting ? "Sending SOS Alert..." : "Send SOS Alert"}
            </Button>
          </div>
        </div>
      </div>
    );
  };
  

  // Render confirmation view after SOS alert is sent
  const renderConfirmationStep = () => (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
      <div className="bg-white rounded-lg border p-8">
        <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="h-12 w-12 text-green-600" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
          SOS Alert Submitted
        </h1>
        <p className="text-lg text-gray-700 mb-6">
          Emergency services have been notified.
        </p>
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Reference ID
          </h3>
          <p className="text-2xl font-bold text-gray-600">{referenceId}</p>
          <p className="text-sm text-gray-500 mt-2">
            Please keep this ID for future communication.
          </p>
        </div>
        <div className="flex flex-col space-y-3">
          <Button onClick={handleCallEmergency} className="bg-gray-800 text-white">
            Call Emergency Services Directly
          </Button>
          <Button
            variant="outline"
            className="border-gray-800 text-gray-800"
            onClick={() => {
              // Reset the SOS flow for a new alert.
              setReferenceId(null);
              setLocationData({ lat: null, lon: null, address: "" });
              setSelectedServices([]);
              setStep("sos");
            }}
          >
            Send Another SOS
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 pb-16">
      <header className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <h1 className="text-2xl md:text-3xl font-bold">Emergency SOS</h1>
          <div className="flex items-center">
            <Phone className="h-5 w-5 mr-2 text-yellow-500" />
            <span className="font-bold">Call 112</span>
            <span className="mx-2">|</span>
            <span className="text-sm">For immediate help</span>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 py-8">
        {step === "sos" && renderSOSForm()}
        {step === "confirmation" && renderConfirmationStep()}
      </main>
    </div>
  );
};

export default SOSPage;
