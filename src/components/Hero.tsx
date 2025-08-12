import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-perfume.jpg";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 to-charcoal/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Cultivate Your
          <span className="block bg-gradient-to-r from-sage to-bamboo bg-clip-text text-transparent">
            Essence
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-pearl/90 max-w-2xl mx-auto">
          Where moments become masterpieces. Discover fragrances that tell your unique story.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="xl" className="bg-sage hover:bg-sage/90 text-charcoal font-semibold">
            Explore Collection
          </Button>
          <Button size="xl" variant="outline" className="border-pearl text-pearl hover:bg-pearl hover:text-charcoal">
            Our Story
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-pearl/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-pearl/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;