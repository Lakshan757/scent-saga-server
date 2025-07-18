import { Ruler, Package, Droplets, Clock } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";

const SizeGuide = () => {
  const fragranceIntensities = [
    {
      type: "Parfum",
      concentration: "20-40%",
      duration: "6-8 hours",
      description: "The most concentrated and luxurious form",
      icon: <Droplets className="h-6 w-6 text-gold" />
    },
    {
      type: "Eau de Parfum",
      concentration: "15-20%",
      duration: "4-6 hours", 
      description: "Perfect balance of intensity and longevity",
      icon: <Droplets className="h-6 w-6 text-gold" />
    },
    {
      type: "Attar (Pure Oil)",
      concentration: "100%",
      duration: "8-12 hours",
      description: "Traditional concentrated perfume oil, alcohol-free and long-lasting",
      icon: <Droplets className="h-6 w-6 text-gold" />
    }
  ];

  const bottleSizes = [
    { 
      size: "10ml", 
      type: "Perfume & Attar", 
      description: "Perfect size for premium perfumes and traditional attar oils. Ideal for trying new scents or travel.",
      price: "₹3,200 - ₹6,600"
    },
    { 
      size: "50ml", 
      type: "Perfume", 
      description: "Classic perfume size, perfect balance of value and portability. Most popular choice.",
      price: "₹13,200 - ₹17,600"
    },
    { 
      size: "100ml", 
      type: "Perfume", 
      description: "Premium luxury size for your signature scent. Best value for regular use.",
      price: "₹22,000 - ₹28,600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-cream to-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center space-x-2 mb-6">
            <Ruler className="h-8 w-8 text-gold" />
            <h1 className="text-5xl font-bold text-midnight">Size Guide</h1>
          </div>
          <p className="text-xl text-charcoal/80 max-w-3xl mx-auto leading-relaxed">
            Understanding fragrance concentrations and bottle sizes to help you 
            choose the perfect amount of luxury for your lifestyle.
          </p>
        </div>
      </section>

      {/* Fragrance Concentration Guide */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-midnight text-center mb-4">
            Fragrance Concentrations
          </h2>
          <p className="text-charcoal/70 text-center mb-12 max-w-2xl mx-auto">
            The concentration of aromatic compounds determines the intensity and longevity of your fragrance.
          </p>

          <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-6">
            {fragranceIntensities.map((intensity, index) => (
              <Card key={index} className="bg-white/80 backdrop-blur-sm border-gold/20 hover:border-gold/40 transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className="mb-4">{intensity.icon}</div>
                  <h3 className="text-xl font-semibold text-midnight mb-2">{intensity.type}</h3>
                  <div className="text-2xl font-bold text-gold mb-2">{intensity.concentration}</div>
                  <div className="flex items-center justify-center space-x-1 mb-3">
                    <Clock className="h-4 w-4 text-charcoal/60" />
                    <span className="text-charcoal/70">{intensity.duration}</span>
                  </div>
                  <p className="text-charcoal/60 text-sm leading-relaxed">{intensity.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Bottle Sizes Guide */}
      <section className="py-16 px-6 bg-gradient-subtle">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-midnight text-center mb-4">
            Bottle Sizes & Occasions
          </h2>
          <p className="text-charcoal/70 text-center mb-12 max-w-2xl mx-auto">
            Choose the perfect size based on how often you'll wear your fragrance and your lifestyle needs.
          </p>

          <div className="grid md:grid-cols-1 gap-6">
            {bottleSizes.map((bottle, index) => (
              <Card key={index} className="bg-white/90 backdrop-blur-sm border-gold/20 hover:border-gold/40 transition-all duration-300 hover:scale-105">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <Package className="h-5 w-5 text-gold" />
                      <div className="text-3xl font-bold text-midnight">{bottle.size}</div>
                    </div>
                    <span className="text-lg font-semibold text-primary">{bottle.price}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-charcoal mb-2">{bottle.type}</h3>
                  <p className="text-charcoal/70 text-sm leading-relaxed">{bottle.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Usage Tips */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-midnight text-center mb-12">
              Application & Usage Tips
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-white/80 backdrop-blur-sm border-gold/20">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold text-midnight mb-4">How Much to Use</h3>
                  <ul className="space-y-3 text-charcoal/70">
                    <li className="flex items-start space-x-2">
                      <span className="text-gold">•</span>
                      <span><strong>Parfum:</strong> 1-2 small dabs on pulse points</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-gold">•</span>
                      <span><strong>Eau de Parfum:</strong> 2-3 sprays on pulse points</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-gold">•</span>
                      <span><strong>Eau de Toilette:</strong> 3-4 sprays, can be more liberal</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-gold">•</span>
                      <span><strong>Eau de Cologne:</strong> 4-6 sprays, refresh as needed</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-gold/20">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold text-midnight mb-4">Best Application Points</h3>
                  <ul className="space-y-3 text-charcoal/70">
                    <li className="flex items-start space-x-2">
                      <span className="text-gold">•</span>
                      <span>Wrists - classic and easily refreshed</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-gold">•</span>
                      <span>Behind ears - intimate and long-lasting</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-gold">•</span>
                      <span>Base of throat - projects beautifully</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-gold">•</span>
                      <span>Inner elbows - warm pulse point</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="mt-12 text-center">
              <Card className="bg-gradient-luxury text-white border-0 inline-block">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold mb-4">Pro Tip</h3>
                  <p className="leading-relaxed max-w-2xl">
                    Apply fragrance to clean, moisturized skin for best longevity. 
                    Avoid rubbing wrists together after application - let the fragrance dry naturally 
                    to preserve the top notes and ensure proper development.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SizeGuide;