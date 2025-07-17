import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { useRef } from 'react';
import heroImage from "@/assets/hero-perfume.jpg";

function AnimatedSphere() {
  const meshRef = useRef();
  
  return (
    <Sphere ref={meshRef} args={[1, 100, 200]} scale={2}>
      <MeshDistortMaterial
        color="#8b5a3c"
        attach="material"
        distort={0.3}
        speed={1.5}
        roughness={0}
      />
    </Sphere>
  );
}

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section id="home" className="min-h-screen flex items-center bg-gradient-hero relative overflow-hidden">
      {/* Panda-themed Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        {/* Panda faces */}
        <div className="absolute top-20 left-20 w-24 h-24 bg-panda-white rounded-full animate-float">
          <div className="absolute top-2 left-3 w-4 h-6 bg-panda-black rounded-full"></div>
          <div className="absolute top-2 right-3 w-4 h-6 bg-panda-black rounded-full"></div>
          <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-panda-black rounded-full"></div>
        </div>
        <div className="absolute bottom-32 right-32 w-20 h-20 bg-panda-white rounded-full animate-float" style={{animationDelay: '1s'}}>
          <div className="absolute top-1 left-2 w-3 h-5 bg-panda-black rounded-full"></div>
          <div className="absolute top-1 right-2 w-3 h-5 bg-panda-black rounded-full"></div>
          <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-panda-black rounded-full"></div>
        </div>
        {/* Bamboo stalks */}
        <div className="absolute top-1/3 left-1/4 w-2 h-32 bg-bamboo-green rounded-full animate-float opacity-60" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-1/4 right-1/4 w-2 h-24 bg-bamboo-green rounded-full animate-float opacity-60" style={{animationDelay: '3s'}}></div>
        <div className="absolute top-1/2 right-1/3 w-1 h-20 bg-bamboo-green rounded-full animate-float opacity-40" style={{animationDelay: '4s'}}></div>
        {/* Bamboo leaves */}
        <div className="absolute top-1/4 right-1/4 w-8 h-3 bg-bamboo-green rounded-full transform rotate-45 animate-float opacity-50" style={{animationDelay: '1.5s'}}></div>
        <div className="absolute bottom-1/3 left-1/3 w-6 h-2 bg-bamboo-green rounded-full transform -rotate-12 animate-float opacity-50" style={{animationDelay: '2.5s'}}></div>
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
                  <DropdownMenuItem 
                    className="text-card-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer"
                    onClick={() => navigate('/collection')}
                  >
                    <span className="font-medium">Perfume Collection</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    className="text-card-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer"
                    onClick={() => navigate('/luxury-gifts')}
                  >
                    <span className="font-medium">Luxury Gifts</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    className="text-card-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer"
                    onClick={() => navigate('/mens-outfit')}
                  >
                    <span className="font-medium">Men's Outfits</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    className="text-card-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer"
                    onClick={() => navigate('/womens-outfit')}
                  >
                    <span className="font-medium">Women's Outfits</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Button variant="premium" size="xl">
                Learn More
              </Button>
            </div>
          </div>

          {/* Hero Image with 3D Element */}
          <div className="relative">
            <div className="relative z-10">
              <img 
                src={heroImage} 
                alt="Luxury Perfume" 
                className="w-full max-w-md mx-auto rounded-2xl shadow-luxury animate-float"
              />
            </div>
            {/* 3D Background Element */}
            <div className="absolute inset-0 -z-10">
              <Canvas camera={{ position: [0, 0, 5] }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} />
                <AnimatedSphere />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1} />
              </Canvas>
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