import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { ChevronDown, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-perfume.jpg";
import perfumeCollection from "@/assets/perfume-collection.jpg";

const Hero = () => {
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);

  const images = [heroImage, perfumeCollection];

  useEffect(() => {
    if (isAutoScrolling) {
      const timer = setTimeout(() => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [currentImageIndex, isAutoScrolling, images.length]);

  const handleSecondImageClick = () => {
    navigate('/fragrance');
    setIsAutoScrolling(true);
  };

  return (
    <div className="space-y-0">
      {/* First Image Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 scale-105"
          style={{ backgroundImage: `url(${images[currentImageIndex]})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-panda-black/80 via-panda-black/60 to-transparent" />
        </div>

        <div className="relative z-10 text-center text-white px-4 sm:px-6 max-w-5xl mx-auto">
          <div className="animate-bounce-in space-y-6 sm:space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-bamboo-green/20 backdrop-blur-md border border-bamboo-green/30 rounded-full animate-fade-in">
              <Sparkles className="w-4 h-4 text-bamboo-light animate-pulse" />
              <span className="text-sm font-medium text-bamboo-light">Premium Fragrances</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-tight font-serif animate-float-slow">
              <span className="block text-panda-white mb-2 sm:mb-4">Cultivate Your</span>
              <span className="block bg-gradient-bamboo bg-clip-text text-transparent animate-gradient-shift bg-[length:200%_auto] text-5xl sm:text-6xl md:text-8xl lg:text-9xl">
                Essence
              </span>
            </h1>
          </div>
          
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-12 text-zen-gray max-w-3xl mx-auto font-light animate-slide-up animate-delay-200 leading-relaxed">
            Where moments become masterpieces. Discover fragrances that tell your unique story.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up animate-delay-300">
            <Button 
              onClick={() => navigate('/explore')}
              size="xl" 
              variant="luxury"
              className="group relative overflow-hidden shadow-luxury hover:shadow-glow"
            >
              <span className="relative z-10">Explore Collection</span>
              <div className="absolute inset-0 bg-gradient-to-r from-bamboo-light to-bamboo-green opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Button>
            <Button 
              onClick={() => navigate('/about')}
              size="xl" 
              variant="outline" 
              className="border-2 border-bamboo-light/40 text-panda-white hover:bg-bamboo-light/10 hover:border-bamboo-light hover:text-bamboo-light backdrop-blur-sm hover:scale-105 transition-all duration-300 shadow-card"
            >
              Our Story
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden sm:block">
            <ChevronDown className="w-8 h-8 text-bamboo-light opacity-70" />
          </div>
        </div>
      </section>

      {/* Second Image Section - Interactive */}
      <section className="relative h-[400px] sm:h-[500px] overflow-hidden cursor-pointer group" onClick={handleSecondImageClick}>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-700 group-hover:scale-110"
          style={{ backgroundImage: `url(${perfumeCollection})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-panda-black/80 via-panda-black/40 to-transparent group-hover:from-panda-black/70 transition-all duration-500" />
        </div>
        
        <div className="relative z-10 flex items-center justify-center h-full text-white text-center px-4 sm:px-6">
          <div className="animate-float space-y-4 sm:space-y-6 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-bamboo-green/20 backdrop-blur-md border border-bamboo-green/30 rounded-full">
              <Sparkles className="w-4 h-4 text-bamboo-light animate-pulse" />
              <span className="text-sm font-medium text-bamboo-light">Signature Collection</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif text-panda-white group-hover:scale-105 transition-transform duration-500">
              Discover Our Signature Collection
            </h2>
            
            <p className="text-base sm:text-lg md:text-xl text-zen-gray leading-relaxed">
              Click to explore our curated fragrance journey
            </p>
            
            <div className="animate-pulse-scale pt-4">
              <span className="inline-flex items-center gap-2 text-base sm:text-lg font-medium bg-gradient-bamboo bg-clip-text text-transparent">
                <span>→</span>
                <span>Click to Begin Your Journey</span>
                <span>←</span>
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;