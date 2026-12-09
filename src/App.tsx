import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import MentionsLegales from "./pages/MentionsLegales";
import APropos from "./pages/APropos";
import AteliersDuFutur from "./pages/AteliersDuFutur";
import Unsubscribe from "./pages/Unsubscribe";
import Livre from "./pages/Livre";
import Conferences from "./pages/Conferences";
import NeuromarketingRennes from "./pages/NeuromarketingRennes";
import AteliersIndex from "./pages/AteliersIndex";
import AtelierPitchDecisif from "./pages/AtelierPitchDecisif";
import AtelierPositionnement from "./pages/AtelierPositionnement";
import CreationIdentiteVisuelle from "./pages/CreationIdentiteVisuelle";
import PiloterStrategieCommunication from "./pages/PiloterStrategieCommunication";
import NotFound from "./pages/NotFound";

import { RouteScroll } from "@/components/RouteScroll";
import { Seo } from "@/components/Seo";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <RouteScroll />
        <Seo />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="/a-propos" element={<APropos />} />
          <Route path="/ateliers-du-futur" element={<AteliersDuFutur />} />
          <Route path="/prospective" element={<AteliersDuFutur />} />
          <Route path="/unsubscribe" element={<Unsubscribe />} />
          <Route path="/livre" element={<Livre />} />
          <Route path="/conferences" element={<Conferences />} />
          <Route path="/neuromarketing-rennes" element={<NeuromarketingRennes />} />
          <Route path="/offres/ateliers" element={<AteliersIndex />} />
          <Route path="/offres/ateliers/positionnement" element={<AtelierPositionnement />} />
          <Route path="/offres/creation-identite-visuelle" element={<CreationIdentiteVisuelle />} />
          <Route path="/offres/ateliers/pitch-decisif" element={<AtelierPitchDecisif />} />
          <Route path="/piloter-strategie-communication-entreprise" element={<PiloterStrategieCommunication />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
