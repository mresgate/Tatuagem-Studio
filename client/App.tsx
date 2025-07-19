import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Sidebar } from "@/components/sidebar";
import Dashboard from "@/pages/Dashboard";
import PlaceholderPage from "@/pages/PlaceholderPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="flex h-screen bg-background">
          <Sidebar />
          <main className="flex-1 overflow-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route
                path="/agendamentos"
                element={
                  <PlaceholderPage
                    title="Agendamentos"
                    description="Gerencie seus agendamentos e sessões aqui."
                  />
                }
              />
              <Route
                path="/clientes"
                element={
                  <PlaceholderPage
                    title="Clientes"
                    description="Visualize e gerencie informações dos seus clientes."
                  />
                }
              />
              <Route
                path="/galeria"
                element={
                  <PlaceholderPage
                    title="Galeria"
                    description="Suas fotos e trabalhos realizados."
                  />
                }
              />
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
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
