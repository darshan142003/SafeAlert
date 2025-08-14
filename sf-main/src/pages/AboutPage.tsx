
import React from "react";
import { AlertTriangle, Clock, Database, Globe, Shield, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const AboutPage = () => {
  // Team members array with LinkedIn URLs
  const teamMembers = [
    {
      name: "Sankalp Mandlecha",
      title: "Computer Science Engineering Student",
      avatar: "👨‍💻",
      linkedin: "https://www.linkedin.com/in/sankalpcg/"
    },
    {
      name: "Darshan Patil",
      title: "Computer Science Engineering Student",
      avatar: "👨‍💻",
      linkedin: "https://www.linkedin.com/in/darshan142003/"
    },
    {
      name: "Pranali Paigude",
      title: "Computer Science Engineering Student",
      avatar: "👩‍💻",
      linkedin: "https://www.linkedin.com/in/pranali-paigude/"
    },
    {
      name: "Pranav Mane",
      title: "Computer Science Engineering Student",
      avatar: "👨‍💻",
      linkedin: "https://www.linkedin.com/in/pranav-mane-a44649252/"
    }
  ];

  return (
    <div className="min-h-screen bg-platinum pb-16">
      {/* Hero Section */}
      <div className="bg-oxford-blue text-platinum py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">About Us</h1>
          <p className="text-lg opacity-90 max-w-3xl mx-auto">
            We are a passionate team of computer engineering students dedicated to leveraging technology for disaster preparedness and response. SafeAlert is our vision for a smarter, AI-driven disaster management system that provides real-time alerts, predictive analysis, and effective coordination during emergencies.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
        {/* Mission Section */}
        <section>
          <div className="bg-white rounded-lg shadow-lg overflow-hidden relative">
            <CardContent className="p-8 relative z-10">
              <h2 className="text-2xl md:text-3xl font-bold text-oxford-blue text-center mb-6">Our Mission</h2>
              <p className="text-gray-700 text-lg max-w-3xl mx-auto text-center mb-8">
                As students, we are continuously learning and refining SafeAlert to make it a reliable and scalable solution for disaster-prone regions. We welcome collaborations, feedback, and support as we work towards making SafeAlert a reality.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-5 bg-oxford-blue/5 rounded-lg">
                  <div className="h-12 w-12 rounded-full bg-charger-yellow flex items-center justify-center mb-4 mx-auto">
                    <AlertTriangle className="h-6 w-6 text-black" />
                  </div>
                  <h3 className="text-xl font-semibold text-oxford-blue text-center mb-2">Predict</h3>
                  <p className="text-gray-700 text-center">
                    Use AI-driven models to forecast potential disasters with high accuracy.
                  </p>
                </div>
                <div className="p-5 bg-oxford-blue/5 rounded-lg">
                  <div className="h-12 w-12 rounded-full bg-charger-yellow flex items-center justify-center mb-4 mx-auto">
                    <Clock className="h-6 w-6 text-black" />
                  </div>
                  <h3 className="text-xl font-semibold text-oxford-blue text-center mb-2">Alert</h3>
                  <p className="text-gray-700 text-center">
                    Provide real-time notifications to authorities, responders, and communities.
                  </p>
                </div>
                <div className="p-5 bg-oxford-blue/5 rounded-lg">
                  <div className="h-12 w-12 rounded-full bg-charger-yellow flex items-center justify-center mb-4 mx-auto">
                    <Database className="h-6 w-6 text-black" />
                  </div>
                  <h3 className="text-xl font-semibold text-oxford-blue text-center mb-2">Respond</h3>
                  <p className="text-gray-700 text-center">
                    Enable coordinated and data-driven disaster response strategies.
                  </p>
                </div>
              </div>
              <p className="text-center text-gray-700 mt-8 font-semibold">
                Let's build a safer, more prepared world—together!
              </p>
            </CardContent>
            {/* Decorative SVG Accent */}
            <svg
              className="absolute top-0 right-0 w-32 h-32 opacity-20"
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="#F76C6C"
                d="M39.4,-66.3C52.2,-56.1,63.2,-44.3,68.9,-30.6C74.7,-16.9,75.3,-1.3,70.8,12.2C66.2,25.6,56.6,36.8,45.5,46.4C34.5,56.1,21.1,64.2,6.1,68.8C-8.8,73.5,-24.8,74.8,-38,69.2C-51.2,63.6,-62.6,51.1,-67.9,36.2C-73.2,21.3,-72.3,4,-68.3,-12.3C-64.3,-28.6,-57.1,-43.6,-46.4,-53.7C-35.7,-63.8,-21.4,-68.9,-6.4,-67.3C8.6,-65.7,17.2,-57.4,39.4,-66.3Z"
                transform="translate(100 100)"
              />
            </svg>
          </div>
        </section>

        {/* Our Team Section */}
        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-oxford-blue mb-6 text-center">Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <a
                key={index}
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transform hover:scale-105 transition-transform duration-200"
              >
                <div className="bg-white p-6 rounded-lg border border-oxford-blue/10 shadow-sm">
                  <div className="mb-4 text-center">
                    <div className="text-5xl mb-3 mx-auto">{member.avatar}</div>
                    <h3 className="text-xl font-semibold text-oxford-blue">{member.name}</h3>
                    <p className="text-charger-yellow font-medium">{member.title}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Technology Section */}
        <section>
          <div className="bg-oxford-blue text-platinum rounded-lg overflow-hidden">
            <div className="p-8 md:p-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Our Technology</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <h3 className="text-xl font-semibold mb-4 flex items-center justify-center">
                    <Shield className="h-5 w-5 mr-2 text-charger-yellow" />
                    ML &amp; DL Powered Models
                  </h3>
                  <p className="text-platinum/80 mb-4 text-center">
                    We use machine learning and deep learning to train models on historical data, identifying complex patterns to forecast disasters.
                  </p>
                  <ul className="space-y-2 text-center">
                    <li className="flex items-center justify-center">
                      <CheckCircle2 className="h-5 w-5 mr-2 text-charger-yellow" />
                      Training on decades of disaster data
                    </li>
                    <li className="flex items-center justify-center">
                      <CheckCircle2 className="h-5 w-5 mr-2 text-charger-yellow" />
                      Advanced predictive algorithms for early warnings
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4 flex items-center justify-center">
                    <Globe className="h-5 w-5 mr-2 text-charger-yellow" />
                    Real-Time Data &amp; Alerts
                  </h3>
                  <p className="text-platinum/80 mb-4 text-center">
                    We take historical and real-time data from sensors, satellites, and weather stations to catch emerging patterns and provide instant alerts.
                  </p>
                  <ul className="space-y-2 text-center">
                    <li className="flex items-center justify-center">
                      <CheckCircle2 className="h-5 w-5 mr-2 text-charger-yellow" />
                      Immediate notifications to communities and responders
                    </li>
                    <li className="flex items-center justify-center">
                      <CheckCircle2 className="h-5 w-5 mr-2 text-charger-yellow" />
                      Post-disaster charity connections to help affected regions
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Partners Section - Currently No Partners */}
        {/*
        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-oxford-blue mb-6">Our Partners</h2>
          <p className="text-gray-700 max-w-3xl mb-8">
            SafeAlert works with government agencies, scientific institutions, and humanitarian organizations around the world.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {partners.map((partner, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border border-oxford-blue/10 flex flex-col items-center justify-center">
                <div className="text-5xl mb-4">{partner.logo}</div>
                <h3 className="text-center text-oxford-blue font-medium">{partner.name}</h3>
              </div>
            ))}
          </div>
        </section>
        */}
      </div>
    </div>
  );
};

export default AboutPage;
