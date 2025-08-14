
import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Database, Users, FileText } from "lucide-react";

const CollaboratePage = () => {
  return (
    <div className="min-h-screen bg-platinum pb-16">
      {/* Hero Section */}
      <div className="relative bg-oxford-blue text-platinum py-16 overflow-hidden">
        <div className="absolute inset-0">
          {/* Decorative SVG background */}
          <svg
            className="absolute top-0 left-0 transform -translate-x-1/2 -translate-y-1/2"
            width="500"
            height="500"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="250"
              cy="250"
              r="250"
              fill="url(#grad1)"
              opacity="0.15"
            />
            <defs>
              <linearGradient id="grad1" x1="0" y1="0" x2="500" y2="500">
                <stop offset="0%" stopColor="#F76C6C" />
                <stop offset="100%" stopColor="#F8E9A1" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Support &amp; Collaborate with SafeAlert
          </h1>
          <p className="text-lg md:text-xl opacity-90 mb-8">
            Connecting charities with those in need during disasters.
          </p>
          <a href="mailto:charities@safealert.in">
            <Button className="bg-charger-yellow text-black hover:bg-charger-yellow/80 px-6 py-3 rounded-md font-medium transition-colors">
              Email Us
            </Button>
          </a>
        </div>
      </div>

      {/* Information Cards */}
      <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
        {/* About SafeAlert */}
        <Card className="bg-white rounded-lg shadow-lg border border-gray-200 relative overflow-hidden">
          <CardContent className="p-8 relative z-10">
            <h2 className="text-3xl font-bold text-oxford-blue mb-4">
              About SafeAlert
            </h2>
            <p className="text-gray-700 mb-4">
              At SafeAlert, we believe in the power of technology and community.
              Our platform provides real-time alerts and connects those in need with organizations that can help.
            </p>
            <p className="text-gray-700">
              If you are a charity, NGO, or relief organization dedicated to disaster
              relief or emergency aid, advertise with us—completely free.
            </p>
          </CardContent>
          {/* Decorative SVG for card accent */}
          <svg
            className="absolute bottom-0 right-0 w-32 h-32 opacity-20"
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#F76C6C"
              d="M39.4,-66.3C52.2,-56.1,63.2,-44.3,68.9,-30.6C74.7,-16.9,75.3,-1.3,70.8,12.2C66.2,25.6,56.6,36.8,45.5,46.4C34.5,56.1,21.1,64.2,6.1,68.8C-8.8,73.5,-24.8,74.8,-38,69.2C-51.2,63.6,-62.6,51.1,-67.9,36.2C-73.2,21.3,-72.3,4,-68.3,-12.3C-64.3,-28.6,-57.1,-43.6,-46.4,-53.7C-35.7,-63.8,-21.4,-68.9,-6.4,-67.3C8.6,-65.7,17.2,-57.4,39.4,-66.3Z"
              transform="translate(100 100)"
            />
          </svg>
        </Card>

        {/* How It Works */}
        <Card className="bg-white rounded-lg shadow-lg border border-gray-200 relative overflow-hidden">
          <CardContent className="p-8 relative z-10">
            <h2 className="text-3xl font-bold text-oxford-blue mb-6">
              How It Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border border-gray-200 rounded-lg shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-center mb-4">
                    <Database className="h-10 w-10 text-charger-yellow" />
                  </div>
                  <h3 className="text-xl font-semibold text-oxford-blue mb-2">
                    Send Your Details
                  </h3>
                  <p className="text-gray-700">
                    Email us your Charity Name, Mission, Banking Details, and Contact Information.
                  </p>
                </CardContent>
              </Card>
              <Card className="border border-gray-200 rounded-lg shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-center mb-4">
                    <Users className="h-10 w-10 text-charger-yellow" />
                  </div>
                  <h3 className="text-xl font-semibold text-oxford-blue mb-2">
                    We Review &amp; Publish
                  </h3>
                  <p className="text-gray-700">
                    We verify and publish your information.
                  </p>
                </CardContent>
              </Card>
              <Card className="border border-gray-200 rounded-lg shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-center mb-4">
                    <FileText className="h-10 w-10 text-charger-yellow" />
                  </div>
                  <h3 className="text-xl font-semibold text-oxford-blue mb-2">
                    Get Connected
                  </h3>
                  <p className="text-gray-700">
                    People in need or willing to donate can reach out to you directly.
                  </p>
                </CardContent>
              </Card>
            </div>
            <p className="text-gray-700 mt-6">
              💙 No fees, no charges. We amplify your impact and ensure help reaches those who need it.
            </p>
          </CardContent>
          <svg
            className="absolute top-0 left-0 w-32 h-32 opacity-20"
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#F8E9A1"
              d="M46.5,-65.4C59.5,-56.8,67.9,-41.8,70.1,-26.5C72.3,-11.2,68.3,4.4,62.6,18.4C56.9,32.4,49.5,44.8,38.8,52.2C28.1,59.7,14.1,62.2,-0.5,63.1C-15.2,64,-30.4,63.3,-42.3,56.4C-54.2,49.5,-62.7,36.3,-67.1,21.2C-71.5,6.1,-71.9,-10.9,-66.4,-26.7C-60.8,-42.4,-49.3,-56.9,-35.4,-65.6C-21.5,-74.3,-10.7,-77.2,3.2,-80.1C17,-83.1,34,-86,46.5,-65.4Z"
              transform="translate(100 100)"
            />
          </svg>
        </Card>

        {/* Our Vision */}
        <Card className="bg-white rounded-lg shadow-lg border border-gray-200 relative overflow-hidden">
          <CardContent className="p-8 relative z-10">
            <h2 className="text-3xl font-bold text-oxford-blue mb-4">Our Vision</h2>
            <p className="text-gray-700 mb-4">
              We envision a world where technology empowers communities to predict, prepare for, and respond to disasters effectively.
            </p>
            <p className="text-gray-700">
              SafeAlert integrates AI-driven insights, real-time data, and GIS technology to make disaster management smarter and more accessible. Our goal is an open-source, community-driven platform that aids governments, emergency responders, and individuals worldwide.
            </p>
          </CardContent>
          <svg
            className="absolute bottom-0 left-0 w-32 h-32 opacity-20"
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#F76C6C"
              d="M40.4,-68.1C52.1,-60.3,62.2,-48.6,67.9,-35.4C73.6,-22.2,74.8,-7.5,70.7,6.5C66.5,20.4,56,32.7,44.1,41.7C32.3,50.7,19.1,56.3,4.1,60.1C-10.8,63.9,-21.6,65.8,-33.2,63.3C-44.8,60.9,-57.1,54.2,-63.5,43.6C-70,33,-70.7,18.6,-71.1,4.7C-71.5,-9.3,-71.7,-23.8,-65.3,-33.7C-58.8,-43.6,-45.6,-48.9,-32.4,-55.5C-19.3,-62.1,-9.7,-70,2.3,-73.3C14.3,-76.6,28.6,-75.9,40.4,-68.1Z"
              transform="translate(100 100)"
            />
          </svg>
        </Card>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <h2 className="text-3xl font-bold text-oxford-blue mb-4">
            Join Us in Making a Difference
          </h2>
          <p className="text-gray-700 mb-8">
            Together, we can save lives.
          </p>
          <a href="mailto:charities@safealert.in">
            <Button className="bg-charger-yellow text-black hover:bg-charger-yellow/80 px-8 py-4 rounded-md font-bold transition-colors">
              Get Listed on SafeAlert
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default CollaboratePage;
