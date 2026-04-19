import "./global.css";
import "./landing.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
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
import Portfolio from "@/pages/Portfolio";
import Notes from "@/pages/Notes";
import Stock from "@/pages/Stock";
import Payments from "@/pages/Payments";
import Statistics from "@/pages/Statistics";
import LegalCenter from "@/pages/LegalCenter";
import CookiePolicy from "@/pages/CookiePolicy";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfUse from "@/pages/TermsOfUse";
import NotFound from "./pages/NotFound";
import CookieBanner from "@/components/CookieBanner";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const queryClient = new QueryClient();

const AppContent = () => {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  if (isLoginPage) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/legal" element={<LegalCenter />} />
        <Route path="/cookie-policy" element={<CookiePolicy />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-use" element={<TermsOfUse />} />
        <Route path="*" element={<Login />} />
      </Routes>
    );
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <div className="w-full h-32 bg-sidebar border-b border-sidebar-border flex items-center px-8 justify-between" style={{ minWidth: 0 }}>
          <div />
          <div className="flex flex-col gap-2 items-end">
            <div className="flex items-center gap-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" className="rounded-full bg-yellow-600 text-black font-semibold px-6">
                    Agendar Sessão
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Agendar Sessão</DialogTitle>
                    <DialogDescription>
                      Preencha os dados para agendar a sua sessão.
                    </DialogDescription>
                  </DialogHeader>
                  <form className="space-y-4">
                    <div>
                      <Label htmlFor="nome">Nome</Label>
                      <Input id="nome" type="text" placeholder="Seu nome" required />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="seu@email.com" required />
                    </div>
                    <div>
                      <Input id="data" type="date" required />
                    </div>
                    <div>
                      <Label htmlFor="hora">Hora</Label>
                      <Input id="hora" type="time" required />
                    </div>
                    <DialogFooter>
                      <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                        Enviar Pedido
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
              <div className="flex items-center bg-black/60 rounded-lg px-3 py-1 ml-2">
                <div className="flex flex-col mr-2 text-right">
                  <span className="font-bold text-white leading-tight">Marina Costa</span>
                  <span className="text-xs text-yellow-200 leading-tight">Tatuadora Sênior</span>
                </div>
                <Avatar className="h-10 w-10 border-2 border-yellow-600">
                  <AvatarImage src="/placeholder.svg" alt="Marina Costa" />
                  <AvatarFallback>MC</AvatarFallback>
                </Avatar>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" className="rounded-full bg-yellow-600 text-black font-semibold px-6">
                    Recursos Extras
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Recursos Extras</DialogTitle>
                    <DialogDescription>
                      Aqui pode colocar opções ou links para recursos extra.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="py-4">(Conteúdo de exemplo)</div>
                </DialogContent>
              </Dialog>
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" variant="outline" className="rounded-full bg-black/60 text-white font-semibold px-6 border-none">
                    Configurações
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Configurações</DialogTitle>
                    <DialogDescription>
                      Aqui pode colocar opções de configuração da conta ou do sistema.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="py-4">(Conteúdo de exemplo)</div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
        <main className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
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
            <Route path="/clientes/:email" element={<ClientArea />} />
            <Route path="/galeria" element={<TattooGallery />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/notas" element={<Notes />} />
            <Route path="/estoque" element={<Stock />} />
            <Route path="/pagamentos" element={<Payments />} />
            <Route path="/estatisticas" element={<Statistics />} />
            <Route path="/legal" element={<LegalCenter />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-use" element={<TermsOfUse />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

const AppContentWithBanner = () => {
  return (
    <>
      <AppContent />
      <CookieBanner />
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppContentWithBanner />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
