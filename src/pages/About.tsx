import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-6 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              The Art of
              <span className="block bg-gradient-to-r from-gold to-rose-gold bg-clip-text text-transparent">
                Luxury Fragrance
              </span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              For over three decades, Luxe Parfum has been crafting extraordinary fragrances 
              that capture the essence of elegance and sophistication.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our Heritage
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Founded in the heart of Grasse, France, our maison has been dedicated to 
                the pursuit of olfactory perfection. Every fragrance tells a story, 
                crafted by master perfumers who understand that scent is an art form.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Our commitment to excellence extends beyond fragrance creation. We source 
                the finest raw materials from around the world, working directly with 
                growers to ensure the highest quality ingredients in every bottle.
              </p>
              <Button variant="luxury" size="lg">
                Discover Our Process
              </Button>
            </div>
            <div className="relative">
              <div className="bg-gradient-card rounded-2xl p-8 shadow-luxury">
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-luxury rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">1</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Sourcing Excellence</h3>
                      <p className="text-muted-foreground">Premium ingredients from renowned regions</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-luxury rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">2</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Master Craftsmanship</h3>
                      <p className="text-muted-foreground">Three generations of perfumery expertise</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-luxury rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">3</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Luxury Experience</h3>
                      <p className="text-muted-foreground">Every detail crafted for perfection</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-b from-secondary/30 to-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Our Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Every decision we make is guided by our commitment to excellence, 
              sustainability, and the timeless art of perfumery.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-card rounded-2xl shadow-card">
              <div className="w-16 h-16 bg-gradient-luxury rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-2xl">🌿</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Sustainability</h3>
              <p className="text-muted-foreground">
                We're committed to ethical sourcing and environmental responsibility 
                in every aspect of our production.
              </p>
            </div>
            
            <div className="text-center p-8 bg-card rounded-2xl shadow-card">
              <div className="w-16 h-16 bg-gradient-luxury rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Innovation</h3>
              <p className="text-muted-foreground">
                Blending traditional techniques with modern innovation to create 
                unique and memorable fragrances.
              </p>
            </div>
            
            <div className="text-center p-8 bg-card rounded-2xl shadow-card">
              <div className="w-16 h-16 bg-gradient-luxury rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-2xl">💎</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">Excellence</h3>
              <p className="text-muted-foreground">
                An unwavering dedication to quality and craftsmanship in every 
                fragrance we create.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;