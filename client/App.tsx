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

const AppContent = () => {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  if (isLoginPage) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Login />} />
      </Routes>
    );
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tattooers-panel" element={<TattooersPanel />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/gallery" element={<TattooGallery />} />
          <Route path="/appointment" element={<AppointmentForm />} />
          <Route path="/client-area" element={<ClientArea />} />
          <Route path="/artist-profile" element={<ArtistProfile />} />
          <Route path="/admin" element={<AdminFeatures />} />
          <Route path="/agendamentos" element={<AppointmentForm />} />
          <Route path="/clientes" element={<ClientArea />} />
          <Route path="/galeria" element={<TattooGallery />} />
          <Route
            path="/portfolio"
            element={
              <PlaceholderPage
                title="Portfólio"
                description="Mostre seus melhores trabalhos."
              />
            }
          />
          <Route
            path="/notas"
            element={
              <PlaceholderPage
                title="Notas"
                description="Suas anotações e lembretes importantes."
              />
            }
          />
          <Route
            path="/estoque"
            element={
              <PlaceholderPage
                title="Estoque"
                description="Controle seu inventário de materiais."
              />
            }
          />
          <Route
            path="/pagamentos"
            element={
              <PlaceholderPage
                title="Pagamentos"
                description="Gerencie recebimentos e finanças."
              />
            }
          />
          <Route
            path="/estatisticas"
            element={
              <PlaceholderPage
                title="Estatísticas"
                description="Visualize métricas e análises do seu negócio."
              />
            }
          />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
};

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
