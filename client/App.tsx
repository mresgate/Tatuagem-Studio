import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Sidebar } from "@/components/sidebar";
import Dashboard from "@/pages/Dashboard";
import Login from "@/pages/Login";
import TattooersPanel from "@/pages/TattooersPanel";
import HomePage from "@/pages/HomePage";
import TattooGallery from "@/pages/TattooGallery";
import AppointmentForm from "@/pages/AppointmentForm";
import ClientArea from "@/pages/ClientArea";
import ArtistProfile from "@/pages/ArtistProfile";
import AdminFeatures from "@/pages/AdminFeatures";
import PlaceholderPage from "@/pages/PlaceholderPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
