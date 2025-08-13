import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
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
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000"
          style={{ backgroundImage: `url(${images[currentImageIndex]})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 to-charcoal/50" />
        </div>

        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
          <div className="animate-bounce-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight font-serif animate-float-slow">
              Cultivate Your
              <span className="block bg-gradient-to-r from-bamboo-green to-bamboo-light bg-clip-text text-transparent animate-gradient-shift">
                Essence
              </span>
            </h1>
          </div>
          
          <p className="text-xl md:text-2xl mb-8 text-muted-foreground max-w-2xl mx-auto font-light animate-slide-up animate-delay-200">
            Where moments become masterpieces. Discover fragrances that tell your unique story.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up animate-delay-300">
            <Button 
              onClick={() => navigate('/explore')}
              size="xl" 
              className="bg-bamboo-green hover:bg-bamboo-green/90 text-primary-foreground font-semibold hover-float hover-glow transition-all duration-300"
            >
              Explore Collection
            </Button>
            <Button 
              size="xl" 
              variant="outline" 
              className="border-muted text-muted-foreground hover:bg-bamboo-light hover:text-primary glass-effect backdrop-blur-sm hover-float transition-all duration-300"
            >
              Our Story
            </Button>
          </div>
        </div>
      </section>

      {/* Second Image Section - Multitasking */}
      <section className="relative h-96 overflow-hidden cursor-pointer" onClick={handleSecondImageClick}>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-500 hover:scale-105"
          style={{ backgroundImage: `url(${perfumeCollection})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
        
        <div className="relative z-10 flex items-center justify-center h-full text-white text-center px-6">
          <div className="animate-float">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-serif text-primary-foreground animate-glow">
              Discover Our Signature Collection
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-6 animate-slide-up animate-delay-100">
              Click to explore our curated fragrance journey
            </p>
            <div className="animate-pulse-scale">
              <span className="text-bamboo-light text-lg bg-gradient-to-r from-bamboo-green to-bamboo-light bg-clip-text text-transparent animate-gradient-shift">
                → Click to Begin Your Journey ←
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;