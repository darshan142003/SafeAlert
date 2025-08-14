import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navigation from './Navigation';
import Footer from './Footer';
import { setupScrollReveal, refreshScrollReveal } from '@/utils/scrollRevealSetup';

const MainLayout = () => {
  const location = useLocation();

  // Initialize animations on mount
  useEffect(() => {
    setupScrollReveal();
  }, []);

  // Refresh animations and scroll to top on route changes
  useEffect(() => {
    window.scrollTo(0, 0);
    refreshScrollReveal();
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />

      {/* Global styles for Mapbox and other components */}
      <style jsx="true" global="true">{`
        /* Pulse animation for map markers */
        @keyframes pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(252, 163, 17, 0.4);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(252, 163, 17, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(252, 163, 17, 0);
          }
        }
        
        /* Map marker customization */
        .mapboxgl-popup {
          max-width: 300px;
        }
        
        .mapboxgl-popup-content {
          padding: 15px;
          border-radius: 8px;
        }
      `}</style>
    </div>
  );
};

export default MainLayout;
