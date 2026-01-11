import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import Index from "./pages/Index";
import Contracts from "./pages/Contracts";
import Friendship from "./pages/Friendship";
import Disputes from "./pages/Disputes";
import Strikes from "./pages/Strikes";
import Waivers from "./pages/Waivers";
import Diagnostic from "./pages/Diagnostic";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/contracts" element={<Contracts />} />
          <Route path="/friendship" element={<Friendship />} />
          <Route path="/disputes" element={<Disputes />} />
          <Route path="/strikes" element={<Strikes />} />
          <Route path="/waivers" element={<Waivers />} />
          <Route path="/diagnostic" element={<Diagnostic />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
