
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, ExternalLink, CheckCircle2, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Organization {
  _id: string;
  name: string;
  type: string;
  disaster: string;
  area: string;
  description: string;
  contactEmail: string;
  contactPhone: string;
  website: string;
  address: string;
  logo: string;
  bankingDetails: {
    bankName: string;
    accountNumber: string;
    routingNumber: string;
    ifsc: string;
    branch: string;
  };
  active: boolean;
  createdAt: string;
}

const CharityPage = () => {
  const [charities, setCharities] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchCharities = async () => {
      setLoading(true);
      try {
        const response = await fetch('http://localhost:3010/api/organizations');
        
        if (!response.ok) {
          throw new Error('Failed to fetch charities');
        }
        
        const data = await response.json();
        setCharities(data.filter((org: Organization) => org.active));
      } catch (error) {
        console.error("Error fetching charities:", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to load organizations. Please try again later.",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchCharities();
  }, [toast]);

  const getDisasterTypes = (disaster: string): string[] => {
    return disaster.split(',').map(type => type.trim());
  };

  return (
    <div className="min-h-screen bg-platinum pb-16">
      <div className="bg-oxford-blue text-platinum py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Support Disaster Relief</h1>
          <p className="text-lg opacity-90 max-w-3xl">
            These organizations are on the front lines of disaster response and recovery.
            Your donations can help provide immediate relief and long-term support to affected communities.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-12 bg-white p-6 rounded-lg border border-oxford-blue/10 text-center">
          <h2 className="text-2xl font-bold text-oxford-blue mb-4">100% Verified Relief Organizations</h2>
          <p className="text-gray-700 max-w-2xl mx-auto mb-6">
            All organizations listed here have been thoroughly vetted to ensure your contributions 
            go directly to disaster relief efforts. We regularly audit their activities and impact.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center bg-oxford-blue/5 px-4 py-2 rounded-full">
              <CheckCircle2 className="text-green-600 h-5 w-5 mr-2" />
              <span className="text-sm">Verified Financials</span>
            </div>
            <div className="flex items-center bg-oxford-blue/5 px-4 py-2 rounded-full">
              <CheckCircle2 className="text-green-600 h-5 w-5 mr-2" />
              <span className="text-sm">Transparent Operations</span>
            </div>
            <div className="flex items-center bg-oxford-blue/5 px-4 py-2 rounded-full">
              <CheckCircle2 className="text-green-600 h-5 w-5 mr-2" />
              <span className="text-sm">Proven Impact</span>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="flex flex-col items-center">
              <Loader2 className="h-10 w-10 text-oxford-blue animate-spin mb-4" />
              <p className="text-oxford-blue">Loading organizations...</p>
            </div>
          </div>
        ) : charities.length === 0 ? (
          <div className="bg-white p-8 rounded-lg text-center">
            <p className="text-lg text-gray-700">No organizations available at this time.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {charities.map((charity) => (
              <Card key={charity._id} className="border border-oxford-blue/10 hover:shadow-md transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="text-4xl mr-3">{charity.logo || '🏥'}</span>
                      <CardTitle className="text-oxford-blue">{charity.name}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pb-4">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <span className="font-medium text-oxford-blue/70 mr-2">{charity.type}</span>
                    <span>•</span>
                    <span className="ml-2">{charity.area}</span>
                  </div>
                  <p className="text-gray-700 mb-4">{charity.description}</p>
                  <div className="bg-oxford-blue/5 p-3 rounded-md mb-4">
                    <h4 className="font-medium text-oxford-blue text-sm mb-1">Contact</h4>
                    <p className="text-gray-700 text-sm">{charity.contactEmail}</p>
                    {charity.contactPhone && (
                      <p className="text-gray-700 text-sm">{charity.contactPhone}</p>
                    )}
                  </div>
                  <div>
                    <h4 className="font-medium text-oxford-blue text-sm mb-2">Disaster Focus</h4>
                    <div className="flex flex-wrap gap-2">
                      {getDisasterTypes(charity.disaster).map((type) => (
                        <span 
                          key={type} 
                          className="text-xs bg-charger-yellow/20 text-charger-yellow/90 px-2 py-1 rounded-full"
                        >
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col space-y-3 pt-2 border-t border-oxford-blue/10">
                  <a href={charity.website} target="_blank" rel="noopener noreferrer">
                    <Button 
                      className="w-full bg-charger-yellow text-black hover:bg-charger-yellow/80"
                    >
                      <Heart className="mr-2 h-4 w-4" />
                      Donate Now
                    </Button>
                    </a>
                  <a 
                    href={charity.website} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm text-oxford-blue hover:text-charger-yellow flex items-center justify-center transition-colors"
                  >
                    Visit Website
                    <ExternalLink className="ml-1 h-3 w-3" />
                  </a>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}

        <div className="mt-12 bg-oxford-blue text-platinum p-8 rounded-lg">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Other Ways to Help</h2>
            <p className="mb-6">
              There are many ways to support disaster relief beyond financial contributions.
              Your time, skills, and resources can make a significant difference.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="bg-oxford-blue/30 p-4 rounded-md">
                <h3 className="font-semibold mb-2 text-charger-yellow">Volunteer</h3>
                <p className="text-sm text-platinum/90">
                  Many organizations need volunteers both locally and remotely. Skills in medicine, construction, 
                  logistics, and technology are especially valuable.
                </p>
              </div>
              <div className="bg-oxford-blue/30 p-4 rounded-md">
                <h3 className="font-semibold mb-2 text-charger-yellow">Donate Supplies</h3>
                <p className="text-sm text-platinum/90">
                  Essential items like clean water, non-perishable food, hygiene products, and first aid 
                  supplies are always needed in disaster areas.
                </p>
              </div>
              <div className="bg-oxford-blue/30 p-4 rounded-md">
                <h3 className="font-semibold mb-2 text-charger-yellow">Raise Awareness</h3>
                <p className="text-sm text-platinum/90">
                  Share information about ongoing disasters and relief efforts on social media and 
                  in your community to help mobilize support.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharityPage;
