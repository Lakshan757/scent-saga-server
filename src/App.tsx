import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Home from "./pages/Home";
import CollectionPage from "./pages/Collection";
import Explore from "./pages/Explore";
import About from "./pages/About";
import Contact from "./pages/Contact";
import SizeGuide from "./pages/SizeGuide";
import MensOutfit from "./pages/MensOutfit";
import WomensOutfit from "./pages/WomensOutfit";
import LuxuryGifts from "./pages/LuxuryGifts";
import Perfume from "./pages/Perfume";
import PerfumeMenPremium from "./pages/PerfumeMenPremium";
import PerfumeMenClassic from "./pages/PerfumeMenClassic";
import PerfumeWomenPremium from "./pages/PerfumeWomenPremium";
import PerfumeWomenClassic from "./pages/PerfumeWomenClassic";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import Payment from "./pages/Payment";
import ShippingInfo from "./pages/ShippingInfo";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<CollectionPage />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/fragrance" element={<Perfume />} />
          <Route path="/mens-outfits" element={<MensOutfit />} />
          <Route path="/womens-outfits" element={<WomensOutfit />} />
          <Route path="/luxury-gifts" element={<LuxuryGifts />} />
          <Route path="/perfume" element={<Perfume />} />
          <Route path="/perfume/men/premium" element={<PerfumeMenPremium />} />
          <Route path="/perfume/men/classic" element={<PerfumeMenClassic />} />
          <Route path="/perfume/women/premium" element={<PerfumeWomenPremium />} />
          <Route path="/perfume/women/classic" element={<PerfumeWomenClassic />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/size-guide" element={<SizeGuide />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/shipping" element={<ShippingInfo />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
