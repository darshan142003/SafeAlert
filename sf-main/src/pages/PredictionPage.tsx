
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { BarChart3, Loader2 } from "lucide-react";
import { AlertCard, recommendedActions } from "@/components/AlertCard";

// 1. Define Types
interface SinglePrediction {
  confidence: number;
  probability: number;
  severity: string;
}

interface RegionPredictions {
  floods: SinglePrediction;
  landslides: SinglePrediction;
}

interface ApiResponse {
  [region: string]: RegionPredictions;
}

type ResultsType = Record<string, SinglePrediction>;

const regions = [
  "Shivajinagar",
  "Kasba Peth",
  "Kothrud",
  "Parvati",
  "Vadgaon Sheri",
  "Pune Cantonment",
  "Hadapsar",
  "Khadakwasla",
  "Bhosari",
  "Pimpri",
  "Chinchwad"
];

const PredictionPage = () => {
  const [isLoading, setIsLoading] = React.useState(false);
  // 2. Type `results` as ResultsType | null
  const [results, setResults] = React.useState<ResultsType | null>(null);
  const [selectedRegion, setSelectedRegion] = React.useState(regions[0]);
  const [disasterType, setDisasterType] = React.useState("all");

  // 3. Type the fetched data
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await fetch(`http://localhost:3010/api/getPredictions/${selectedRegion}`);
      const data: ApiResponse = await res.json();
      const prediction = data[selectedRegion];

      if (disasterType !== "all") {
        setResults({ [disasterType]: prediction[disasterType] });
      } else {
        setResults(prediction);
      }
    } catch (error) {
      console.error("Error fetching prediction:", error);
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-platinum pb-16">
      <div className="bg-oxford-blue text-platinum py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Disaster Prediction</h1>
          <p className="text-lg opacity-90 max-w-3xl">
            Get predictions and risk assessments for potential natural disasters in your area.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left panel: Prediction parameters */}
          <div className="lg:col-span-1">
            <Card className="border-oxford-blue/20">
              <CardHeader>
                <CardTitle className="text-oxford-blue">Prediction Parameters</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Disaster Type */}
                  <div className="space-y-2">
                    <Label htmlFor="disaster-type">Disaster Type</Label>
                    <select
                      id="disaster-type"
                      className="w-full p-2 border border-oxford-blue/20 rounded-md"
                      value={disasterType}
                      onChange={(e) => setDisasterType(e.target.value)}
                    >
                      <option value="all">All</option>
                      <option value="floods">Floods</option>
                      <option value="landslides">Landslides</option>
                    </select>
                  </div>
                  {/* Location */}
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <select
                      id="location"
                      className="w-full p-2 border border-oxford-blue/20 rounded-md"
                      value={selectedRegion}
                      onChange={(e) => setSelectedRegion(e.target.value)}
                    >
                      {regions.map((region) => (
                        <option key={region} value={region}>
                          {region}
                        </option>
                      ))}
                    </select>
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-charger-yellow text-black hover:bg-charger-yellow/80"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <BarChart3 className="mr-2 h-4 w-4" />
                        Generate Prediction
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Right panel: Prediction results using AlertCard */}
          <div className="lg:col-span-2">
            {results ? (
              <Card className="border-oxford-blue/20">
                <CardHeader>
                  <CardTitle className="text-oxford-blue">
                    Prediction Results for {selectedRegion}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {Object.entries(results).map(([disaster, prediction]) => {
                    // Convert disaster type string to a display value, e.g., capitalize first letter
                    const displayDisaster =
                      disaster === "floods"
                        ? "Flood"
                        : disaster === "landslides"
                        ? "Landslide"
                        : disaster;
                    return (
                      <div key={disaster} className="mb-8">
                        <AlertCard
                          disasterType={displayDisaster}
                          region={selectedRegion}
                          severity={prediction.severity}
                          confidence={prediction.confidence}
                          probability={prediction.probability * 100}
                        />
                        <div className="mt-4 p-4 bg-white rounded-lg shadow">
                          <h4 className="font-semibold text-gray-800 mb-2">
                            Recommended Actions
                          </h4>
                          <ul className="list-disc ml-4 text-sm text-gray-700 space-y-1">
                            {recommendedActions[disaster]?.map((action, idx) => (
                              <li key={idx}>{action}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            ) : (
              <div className="h-full flex items-center justify-center bg-white rounded-lg border border-oxford-blue/20 p-8">
                <div className="text-center max-w-md">
                  <BarChart3 className="h-16 w-16 text-oxford-blue/20 mx-auto mb-4" />
                  <h3 className="text-xl font-medium text-oxford-blue mb-2">
                    Prediction Results
                  </h3>
                  <p className="text-gray-600">
                    Select your parameters and generate a prediction to see risk assessments and recommended actions.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictionPage;
