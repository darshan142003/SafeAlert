
import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import Earth3D from "@/components/Earth3D";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, ArrowRight, Shield, Globe, Phone, Loader2 } from "lucide-react"; // Added Loader2
import { getDisasterHotspots } from "@/services/disasterService"; // Removed getRecentDisasters, DisasterAlert
import { useToast } from "@/hooks/use-toast"; // Added useToast

// Define Alert interface (similar to MapPage)
interface Alert {
  _id: string;
  alert_source: string;
  area_description: string;
  centroid_lat: number;
  centroid_lon: number;
  created_at: string;
  disaster_type: string;
  effective_end_time: string;
  effective_start_time: string;
  severity: string;
  severity_color: string;
  severity_level: string;
  warning_message: string;
}

const Index = () => {
  const [hotspots, setHotspots] = useState([]);
  const [latestAlerts, setLatestAlerts] = useState<Alert[]>([]); // Renamed state for clarity
  const [loadingAlerts, setLoadingAlerts] = useState(true); // Separate loading state for alerts
  const [loadingHotspots, setLoadingHotspots] = useState(true); // Separate loading state for hotspots
  const { toast } = useToast(); // Initialize toast
  const earthSectionRef = useRef<HTMLDivElement>(null);
  const scrollRevealRefs = useRef<(HTMLElement | null)[]>([]);

  // Fetch Hotspots
  useEffect(() => {
    const fetchHotspots = async () => {
      setLoadingHotspots(true);
      try {
        const hotspotsData = await getDisasterHotspots();
        setHotspots(hotspotsData);
      } catch (error) {
        console.error("Error fetching hotspots:", error);
        // Optionally show a toast for hotspot errors
      } finally {
        setLoadingHotspots(false);
      }
    };
    fetchHotspots();
  }, []);

  // Fetch Latest Alerts
  useEffect(() => {
    const fetchAlerts = async () => {
      setLoadingAlerts(true);
      try {
        const response = await fetch('http://localhost:3010/api/getAlerts');
        if (!response.ok) {
          throw new Error('Failed to fetch alerts');
        }
        const data = await response.json();
        // Sort alerts by creation date descending and take the latest 3
        const sortedAlerts = data.sort((a: Alert, b: Alert) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        setLatestAlerts(sortedAlerts.slice(0, 3));
      } catch (error) {
        console.error("Error fetching latest alerts:", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to load recent alerts. Please try again later.",
        });
      } finally {
        setLoadingAlerts(false);
      }
    };
    fetchAlerts();
  }, [toast]); // Added toast dependency

  // Scroll effects (keep existing logic - moved from fetchAlerts useEffect)
  useEffect(() => {
    const handleScroll = () => {
      // Earth rotation effect
      if (earthSectionRef.current) {
        const scrollPos = window.scrollY;
        const earthElement = earthSectionRef.current;
        const earthRect = earthElement.getBoundingClientRect();
        
        if (earthRect.top < window.innerHeight && earthRect.bottom > 0) {
          // Apply rotation based on scroll position
          const rotationFactor = scrollPos * 0.05;
          earthElement.style.transform = `rotateY(${rotationFactor}deg)`;
        }
      }
      
      // Scroll reveal for elements
      scrollRevealRefs.current.forEach(el => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const isVisible = (rect.top <= window.innerHeight * 0.8);
        
        if (isVisible) {
          el.classList.add('visible');
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    // Initial check for elements in view
    setTimeout(() => {
      handleScroll();
    }, 100);
    // End of handleScroll function definition

    // Setup scroll listener
    window.addEventListener("scroll", handleScroll);
    // Initial check for elements in view
    setTimeout(() => {
      handleScroll();
    }, 100);

    // Cleanup function for scroll listener
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []); // Empty dependency array as it doesn't depend on props or state

  // Create metaball elements for background effect (keep existing logic)
  const renderMetaballs = () => {
    const metaballs = [];
    for (let i = 0; i < 5; i++) {
      const size = Math.random() * 100 + 50;
      const left = Math.random() * 100;
      const top = Math.random() * 100;
      const delay = Math.random() * 5;
      
      metaballs.push(
        <div 
          key={i}
          className="metaball"
          style={{
            width: `${size}px`,
            height: `${size}px`,
            left: `${left}%`,
            top: `${top}%`,
            animationDelay: `${delay}s`
          }}
        />
      );
    }
    return metaballs;
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-oxford-blue text-platinum relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          {renderMetaballs()}
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 z-10 mb-12 md:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Real-time Disaster Monitoring & Response
            </h1>
            <p className="text-lg md:text-xl mb-8 opacity-90 max-w-lg animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Track, predict, and respond to natural disasters worldwide with SafeAlert's comprehensive emergency management platform.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <Button asChild className="bg-charger-yellow text-black hover:bg-charger-yellow/80 font-medium text-lg px-8 py-6">
                <Link to="/map">View Live Alerts</Link>
              </Button>
              <Button asChild variant="outline" className="bg-red-600 hover:bg-red-700 text-white border-none font-medium text-lg px-8 py-6">
                <Link to="/sos">Emergency SOS</Link>
              </Button>
            </div>
          </div>
          <div ref={earthSectionRef} className="md:w-1/2 h-[400px] md:h-[500px] relative flex items-center justify-center animate-float">
            <div className="w-full h-full overflow-hidden rounded-lg">
              <Earth3D hotspots={hotspots} />
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-oxford-blue to-transparent"></div>
      </section>

      {/* Mission Statement */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-2 border-oxford-blue rounded-lg p-8 md:p-12 text-center max-w-4xl mx-auto scroll-reveal" ref={el => scrollRevealRefs.current[0] = el}>
            <h2 className="text-3xl font-bold text-oxford-blue mb-6 gradient-text">Our Mission</h2>
            <p className="text-lg text-gray-800 mb-8">
              SafeAlert is dedicated to empowering communities and responders with reliable, 
              actionable information during natural disasters. By leveraging cutting-edge 
              technology and data, we aim to reduce response times, improve preparedness, 
              and ultimately save lives when every second counts.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
              <div className="flex flex-col items-center scroll-reveal" ref={el => scrollRevealRefs.current[1] = el}>
                <div className="w-16 h-16 rounded-full bg-oxford-blue flex items-center justify-center mb-4 glow">
                  <AlertTriangle className="text-charger-yellow h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Early Warning</h3>
                <p className="text-gray-700">Real-time alerts give critical advance notice</p>
              </div>
              <div className="flex flex-col items-center scroll-reveal" ref={el => scrollRevealRefs.current[2] = el}>
                <div className="w-16 h-16 rounded-full bg-oxford-blue flex items-center justify-center mb-4 glow">
                  <Shield className="text-charger-yellow h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Protection</h3>
                <p className="text-gray-700">Actionable safety information for all situations</p>
              </div>
              <div className="flex flex-col items-center scroll-reveal" ref={el => scrollRevealRefs.current[3] = el}>
                <div className="w-16 h-16 rounded-full bg-oxford-blue flex items-center justify-center mb-4 glow">
                  <Globe className="text-charger-yellow h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Global Coverage</h3>
                <p className="text-gray-700">Monitoring disasters across all continents</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Alerts */}
      <section className="bg-platinum py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 scroll-reveal" ref={el => scrollRevealRefs.current[4] = el}>
            <h2 className="text-3xl font-bold text-oxford-blue mb-3 gradient-text">Recent Alerts</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Stay informed with the latest natural disaster events from around the world
            </p>
          </div>

          {loadingAlerts ? ( // Use loadingAlerts state
            <div className="flex justify-center items-center h-64">
              <Loader2 className="h-12 w-12 text-oxford-blue animate-spin" />
            </div>
          ) : latestAlerts.length === 0 ? (
            <div className="text-center text-gray-500 py-10">
              <AlertTriangle className="mx-auto h-10 w-10 text-gray-400 mb-3" />
              <p>No recent alerts found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {latestAlerts.map((alert, index) => ( // Use latestAlerts state
                <Card
                  key={alert._id} // Use _id from API
                  className="overflow-hidden hover:shadow-lg transition-shadow duration-300 scroll-reveal"
                  ref={el => scrollRevealRefs.current[5 + index] = el}
                >
                  {/* Use severity_color from API for top border */}
                  <div className="h-2" style={{ backgroundColor: alert.severity_color || '#FCA311' }}></div>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      {/* Display Severity Level */}
                      <div className="flex items-center">
                         <span
                           className={`w-3 h-3 rounded-full mr-2`}
                           style={{ backgroundColor: alert.severity_color || '#FCA311' }}
                         ></span>
                         <span className="font-medium text-sm text-gray-600">
                           {alert.severity_level || 'Unknown Severity'}
                         </span>
                      </div>
                      {/* Display Date with validation */}
                      <span className="text-sm text-gray-500">
                        {(() => {
                          const date = new Date(alert.created_at);
                          // Check if the date is valid before formatting
                          return !isNaN(date.getTime()) ? date.toLocaleDateString() : 'Date Unavailable';
                        })()}
                      </span>
                    </div>
                    {/* Display Disaster Type */}
                    <h3 className="text-xl font-semibold text-oxford-blue mb-2">
                      {alert.disaster_type}
                    </h3>
                    {/* Display Area Description */}
                    <p className="text-gray-700 mb-3 line-clamp-2">{alert.area_description}</p>
                    {/* Display Alert Source (Optional, could replace location) */}
                    <div className="flex items-center text-sm text-gray-600 mb-5">
                      <Globe className="h-4 w-4 mr-1" />
                      {alert.alert_source || 'Global'} {/* Fallback if source is missing */}
                    </div>
                    {/* Link to Map Page with correct ID */}
                    <Link
                      to={`/map?disaster=${alert._id}`}
                      className="inline-flex items-center text-oxford-blue font-medium hover:text-charger-yellow transition-colors"
                    >
                      View on map
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
                    
          <div className="mt-12 text-center scroll-reveal" ref={el => scrollRevealRefs.current[8] = el}>
            <Button asChild className="bg-oxford-blue hover:bg-oxford-blue/80 text-platinum">
              <Link to="/map">View All Alerts</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="bg-charger-yellow py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center scroll-reveal" ref={el => scrollRevealRefs.current[9] = el}>
          <h2 className="text-3xl font-bold text-black mb-5 shiny-text">Need Immediate Assistance?</h2>
          <p className="text-black/80 text-lg mb-8 max-w-3xl mx-auto">
            If you or someone you know is currently in danger from a natural disaster, 
            our SOS system can help connect you with emergency services.
          </p>
          <Button asChild size="lg" className="bg-red-600 hover:bg-red-700 text-white text-lg px-8 py-6">
            <Link to="/sos" className="inline-flex items-center">
              <Phone className="mr-2 h-5 w-5" />
              Emergency SOS
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
