import Header from "@/components/Header";
import Footer from "@/components/Footer";
import OutfitCard from "@/components/OutfitCard";
import { getOutfitsByCategory } from "@/data/outfits";
import { Leaf } from "lucide-react";

const MensOutfit = () => {
  const mensOutfits = getOutfitsByCategory('men');

  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-20">
        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-to-br from-background via-muted/20 to-background overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(120,119,198,0.05),transparent)]" />
          
          <div className="container mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center mb-4">
                <Leaf className="h-8 w-8 text-primary mr-2" />
                <span className="text-sm uppercase tracking-wider text-muted-foreground font-medium">
                  Bamboo Petal Collection
                </span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
                Men's
                <span className="block bg-gradient-luxury bg-clip-text text-transparent mt-2">
                  Luxury Collection
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Sustainable elegance inspired by bamboo petals. Each piece crafted with eco-friendly bamboo fibers, 
                combining timeless style with environmental consciousness.
              </p>
            </div>

            {/* Product Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {mensOutfits.map((outfit) => (
                <OutfitCard
                  key={outfit.id}
                  id={outfit.id}
                  name={outfit.name}
                  price={outfit.price}
                  image={outfit.image}
                  description={outfit.description}
                  category={outfit.category}
                  featured={outfit.featured}
                />
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default MensOutfit;