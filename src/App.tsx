import { SyncSidebar } from "@/components/SyncSidebar";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import SkeletonPage from "./pages/SkeletonPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="flex min-h-screen w-full bg-background">
          <SyncSidebar />
          <div className="ml-60 flex-1 transition-all duration-300">
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/financeiro" element={<SkeletonPage title="Financeiro" />} />
            <Route path="/relatorio" element={<SkeletonPage title="Relatório" />} />
            <Route path="/produtos" element={<SkeletonPage title="Produtos" />} />
            <Route path="/clientes" element={<SkeletonPage title="Clientes" />} />
            <Route path="/checkout" element={<SkeletonPage title="Checkout" />} />
            <Route path="/link-pagamento" element={<SkeletonPage title="Link de Pagamento" />} />
            <Route path="/sync-awards" element={<SkeletonPage title="Sync Awards" />} />
            <Route path="/sync-scale" element={<SkeletonPage title="Sync Scale" />} />
            <Route path="/central-de-apps" element={<SkeletonPage title="Central de Apps" />} />
            <Route path="/api" element={<SkeletonPage title="API" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </div>
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
