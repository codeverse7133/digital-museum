import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SiteLayout from "./components/layout/SiteLayout";
import Index from "./pages/Index";
import Collections from "./pages/Collections";
import ArtifactDetail from "./pages/ArtifactDetail";
import VirtualTour from "./pages/VirtualTour";
import GalleryWalk from "./pages/GalleryWalk";
import Admin from "./pages/Admin";
import PlaceholderPage from "./pages/PlaceholderPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<Index />} />
            <Route path="/bo-suu-tap" element={<Collections />} />
            <Route path="/hien-vat/:id" element={<ArtifactDetail />} />
            <Route path="/tour-ao" element={<VirtualTour />} />
            <Route path="/phong-trung-bay" element={<GalleryWalk />} />
            <Route path="/quan-tri" element={<Admin />} />
            <Route path="/bao-tang" element={<PlaceholderPage title="Bảo tàng" />} />
            <Route path="/trien-lam" element={<PlaceholderPage title="Triển lãm" />} />
            <Route path="/kham-pha" element={<PlaceholderPage title="Khám phá" />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
