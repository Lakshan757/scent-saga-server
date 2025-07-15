import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import heroImage from "@/assets/hero-perfume.jpg";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden">
      {/* Panda Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/lovable-uploads/33df7f71-d357-4008-a84a-5eec023f99e7.png')`
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Discover Your
              <span className="block bg-gradient-to-r from-gold to-rose-gold bg-clip-text text-transparent">
                Signature Scent
              </span>
            </h1>
            <p className="text-xl text-white/80 mb-8 max-w-2xl">
              Immerse yourself in our curated collection of luxury fragrances. 
              Each perfume tells a unique story, crafted with the finest ingredients 
              from around the world.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="luxury" size="xl" className="group">
                    Explore Collection
                    <ChevronDown className="ml-2 h-4 w-4 transform group-hover:translate-y-1 transition-transform" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 bg-card border-border shadow-luxury">
                  <DropdownMenuItem className="text-card-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer">
                    <span className="font-medium">Perfume Collection</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-card-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer">
                    <span className="font-medium">Luxury Gifts</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-card-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer">
                    <span className="font-medium">Men's Outfits</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-card-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer">
                    <span className="font-medium">Women's Outfits</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Button variant="premium" size="xl">
                Learn More
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative z-10">
              <img 
                src={heroImage} 
                alt="Luxury Perfume" 
                className="w-full max-w-md mx-auto rounded-2xl shadow-luxury animate-float"
              />
            </div>
            {/* Glow Effects */}
            <div className="absolute -inset-4 bg-gradient-luxury opacity-20 blur-2xl rounded-full animate-glow"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/40 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;