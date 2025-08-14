
import React, { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./components/MainLayout";
import Index from "./pages/Index";
import MapPage from "./pages/MapPage";
import PredictionPage from "./pages/PredictionPage";
import CharityPage from "./pages/CharityPage";
import SOSPage from "./pages/SOSPage";
import AboutPage from "./pages/AboutPage";
import CollaboratePage from "./pages/CollaboratePage";
import ContactPage from "./pages/ContactPage";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import NotFound from "./pages/NotFound";

// Create a JavaScript function to add scroll reveal effect to elements
const initScrollReveal = () => {
  const handleScroll = () => {
    const elements = document.querySelectorAll('.scroll-reveal');
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const isVisible = rect.top <= window.innerHeight * 0.8;
      
      if (isVisible) {
        el.classList.add('visible');
      }
    });
  };

  window.addEventListener('scroll', handleScroll);
  // Initial check
  setTimeout(handleScroll, 100);
};

const queryClient = new QueryClient();

const App = () => {
  // Initialize scroll reveal effect on mount
  useEffect(() => {
    initScrollReveal();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Index />} />
              <Route path="/map" element={<MapPage />} />
              <Route path="/prediction" element={<PredictionPage />} />
              <Route path="/charity" element={<CharityPage />} />
              <Route path="/sos" element={<SOSPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/collaborate" element={<CollaboratePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
