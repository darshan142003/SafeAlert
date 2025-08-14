
import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Facebook, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-oxford-blue text-platinum">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center">
              <img src="/logo.png" alt="SafeAlert Logo" className="h-8 w-8 mr-2" />
              <span className="text-xl font-bold">SafeAlert</span>
            </Link>
            <p className="mt-4 text-sm">
              A comprehensive natural disaster management solution for tracking, predicting, and responding to emergencies.
            </p>
            {/* <div className="flex mt-6 space-x-4">
              <a href="#" className="text-platinum hover:text-charger-yellow">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-platinum hover:text-charger-yellow">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-platinum hover:text-charger-yellow">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-platinum hover:text-charger-yellow">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="mailto:contact@safealert.in" className="text-platinum hover:text-charger-yellow">
                <Mail className="h-5 w-5" />
              </a>
            </div> */}
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Pages</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-charger-yellow">Home</Link></li>
              <li><Link to="/map" className="hover:text-charger-yellow">Map</Link></li>
              <li><Link to="/prediction" className="hover:text-charger-yellow">Prediction</Link></li>
              <li><Link to="/charity" className="hover:text-charger-yellow">Charity</Link></li>
              <li><Link to="/sos" className="hover:text-charger-yellow">SOS</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">About</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:text-charger-yellow">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-charger-yellow">Contact</Link></li>
              <li><Link to="/collaborate" className="hover:text-charger-yellow">Collaborate</Link></li>
              <li><Link to="/privacy" className="hover:text-charger-yellow">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-charger-yellow">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        {/* Disclaimer */}
        <div className="mt-8 flex items-start text-sm text-charger-yellow">
          <AlertTriangle className="w-4 h-4 mr-2 mt-1" />
          <p>
            Disclaimer: Predictions provided by SafeAlert are generated using AI models and should not be taken at face value. Please consult local authorities for official information and guidance during emergencies.
          </p>
        </div>
        <div className="border-t border-platinum/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm">© {new Date().getFullYear()} SafeAlert. All rights reserved.</p>
          <div className="mt-4 md:mt-0 text-sm">
            <Link to="/privacy" className="hover:text-charger-yellow mr-6">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-charger-yellow">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
