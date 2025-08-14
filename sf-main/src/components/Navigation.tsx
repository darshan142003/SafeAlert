import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, AlertTriangle, Map, BarChart3, Heart, PhoneCall, Users, Info, Mail } from 'lucide-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu when changing routes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navItems = [
    { to: '/', label: 'Home', icon: <AlertTriangle className="h-5 w-5" /> },
    { to: '/map', label: 'Map', icon: <Map className="h-5 w-5" /> },
    { to: '/prediction', label: 'Prediction', icon: <BarChart3 className="h-5 w-5" /> },
    { to: '/charity', label: 'Charity', icon: <Heart className="h-5 w-5" /> },
    { to: '/sos', label: 'SOS', icon: <PhoneCall className="h-5 w-5" /> },
    { to: '/about', label: 'About', icon: <Info className="h-5 w-5" /> },
    { to: '/collaborate', label: 'Collaborate', icon: <Users className="h-5 w-5" /> },
    { to: '/contact', label: 'Contact', icon: <Mail className="h-5 w-5" /> },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  // Google Play badge image URL
  const playBadge = 'https://play.google.com/intl/en_us/badges/images/generic/en_badge_web_generic.png';

  return (
    <nav className="bg-oxford-blue text-platinum sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center">
              <img src="/logo.png" alt="SafeAlert Logo" className="h-8 w-8 mr-2" />
              <span className="text-xl font-bold">SafeAlert</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === item.to
                    ? 'bg-oxford-blue/30 text-charger-yellow'
                    : 'text-platinum hover:bg-oxford-blue/20 hover:text-charger-yellow'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://github.com/sankalpcg/safealert-apk-repo/releases/download/SafeAlert-Official-Release/safealert-app-v3.apk"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={playBadge}
                alt="Get it on Google Play"
                className="h-10 w-auto"
              />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-platinum hover:text-charger-yellow focus:outline-none"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-oxford-blue/95">
          <div className="pt-2 pb-3 space-y-1 sm:px-3 h-full overflow-auto mobile-menu">
            <div className="flex justify-end px-4">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-platinum hover:text-charger-yellow focus:outline-none"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center px-3 py-3 rounded-md text-base font-medium ${
                  location.pathname === item.to
                    ? 'bg-oxford-blue/30 text-charger-yellow'
                    : 'text-platinum hover:bg-oxford-blue/20 hover:text-charger-yellow'
                }`}
                onClick={() => setIsOpen(false)}
              >
                <span className="ml-3">{item.label}</span>
              </Link>
            ))}
            <a
              href="https://github.com/sankalpcg/safealert-apk-repo/releases/download/SafeAlert-Official-Release/safealert-app-v3.apk"
              target="_blank"
              rel="noopener noreferrer"
              className="flex justify-center mt-4"
              onClick={() => setIsOpen(false)}
            >
              <img
                src={playBadge}
                alt="Get it on Google Play"
                className="h-10 w-auto"
              />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
