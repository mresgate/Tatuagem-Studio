import "./global.css";
import "./landing.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";
import { useEffect, useState } from "react";
import { Sidebar, SidebarContent } from "@/components/sidebar";
import { Menu, Calendar } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Dashboard from "@/pages/Dashboard";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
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
  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/signup";
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    let animationFrame = 0;

    const updateViewportHeight = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(() => {
        const viewportHeight =
          window.visualViewport?.height ?? window.innerHeight;
        document.documentElement.style.setProperty(
          "--app-height",
          `${viewportHeight}px`,
        );
      });
    };

    updateViewportHeight();

    const visualViewport = window.visualViewport;

    window.addEventListener("resize", updateViewportHeight);
    window.addEventListener("orientationchange", updateViewportHeight);
    visualViewport?.addEventListener("resize", updateViewportHeight);
    visualViewport?.addEventListener("scroll", updateViewportHeight);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", updateViewportHeight);
      window.removeEventListener("orientationchange", updateViewportHeight);
      visualViewport?.removeEventListener("resize", updateViewportHeight);
      visualViewport?.removeEventListener("scroll", updateViewportHeight);
    };
  }, []);

  if (isAuthPage) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/legal" element={<LegalCenter />} />
        <Route path="/cookie-policy" element={<CookiePolicy />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-use" element={<TermsOfUse />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="flex min-h-screen-safe bg-background lg:h-screen-safe lg:overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      <div className="flex min-w-0 flex-1 flex-col lg:min-h-0">
        {/* Header */}
        <header
          className="sticky top-0 z-40 flex h-20 w-full flex-shrink-0 items-center justify-between border-b border-sidebar-border bg-sidebar px-4 lg:h-32 lg:px-8"
          style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
        >
          <div className="flex items-center gap-4">
            {/* Mobile Menu Toggle */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden text-sidebar-foreground"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="p-0 border-r-sidebar-border bg-sidebar w-64"
              >
                <SidebarContent onClose={() => setIsMobileMenuOpen(false)} />
              </SheetContent>
            </Sheet>

            {/* Brand/Mobile Title */}
            <div className="lg:hidden">
              <h1
                className="text-lg font-bold titulo-gradient leading-tight"
                style={{ fontFamily: "Lobster, cursive" }}
              >
                Artist Agendor
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 lg:gap-4 ml-auto">
            {/* Action Buttons - Desktop and Mobile (some hidden on mobile) */}
            <div className="hidden sm:flex items-center gap-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    size="lg"
                    className="rounded-full bg-yellow-600 text-black font-semibold px-4 lg:px-6"
                  >
                    Agendar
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
                      <Input
                        id="nome"
                        type="text"
                        placeholder="Seu nome"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="seu@email.com"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="data">Data</Label>
                        <Input id="data" type="date" required />
                      </div>
                      <div>
                        <Label htmlFor="hora">Hora</Label>
                        <Input id="hora" type="time" required />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button
                        type="submit"
                        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                      >
                        Enviar Pedido
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            {/* User Profile */}
            <div className="flex items-center bg-black/60 rounded-lg px-2 lg:px-3 py-1">
              <div className="hidden md:flex flex-col mr-2 text-right">
                <span className="font-bold text-white text-xs lg:text-sm leading-tight">
                  Marina Costa
                </span>
                <span className="text-[10px] lg:text-xs text-yellow-200 leading-tight">
                  Tatuadora Sênior
                </span>
              </div>
              <Avatar className="h-8 w-8 lg:h-10 lg:w-10 border-2 border-yellow-600">
                <AvatarImage src="/placeholder.svg" alt="Marina Costa" />
                <AvatarFallback>MC</AvatarFallback>
              </Avatar>
            </div>

            {/* Quick Settings - Mobile Dropdown or hidden */}
            <div className="lg:hidden">
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="text-sidebar-foreground"
                  >
                    <Calendar className="h-5 w-5" />
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Ações Rápidas</DialogTitle>
                  </DialogHeader>
                  <div className="grid grid-cols-1 gap-4 py-4">
                    <Button className="bg-yellow-600 text-black">
                      Novo Agendamento
                    </Button>
                    <Button variant="outline">Configurações</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Desktop Settings */}
            <div className="hidden lg:flex items-center gap-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    size="lg"
                    className="rounded-full bg-yellow-600 text-black font-semibold px-6"
                  >
                    Recursos Extras
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Recursos Extras</DialogTitle>
                  </DialogHeader>
                  <div className="py-4">(Conteúdo de exemplo)</div>
                </DialogContent>
              </Dialog>
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full bg-black/60 text-white font-semibold px-6 border-none"
                  >
                    Configurações
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Configurações</DialogTitle>
                  </DialogHeader>
                  <div className="py-4">(Conteúdo de exemplo)</div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </header>

        <main
          className="ios-scroll flex-1 min-h-0 overflow-visible overflow-x-hidden bg-background/50 lg:overflow-y-auto lg:backdrop-blur-sm"
          style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
        >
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
