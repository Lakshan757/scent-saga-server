import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import perfumeMidnight from "@/assets/perfume-midnight.jpg";
import perfumeAmber from "@/assets/perfume-amber.jpg";
import perfumeRose from "@/assets/perfume-rose.jpg";

const PerfumeMenClassic = () => {
  const classicMenProducts = [
    {
      name: "Choco Delight",
      price: "₹8,500",
      image: perfumeMidnight,
      description: "Brown color with broken chocolate design bottle - rich cocoa and vanilla notes for sophisticated taste.",
      theme: "brown"
    },
    {
      name: "Dark Aura",
      price: "₹9,200",
      image: perfumeAmber,
      description: "Light black color with charcoal-themed bottle & background - mysterious and powerful masculine essence.",
      theme: "charcoal"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-20">
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            {/* Header */}
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Men's Classic
                <span className="block bg-gradient-luxury bg-clip-text text-transparent">
                  Collection
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Timeless fragrances that define classic masculinity and sophisticated charm.
              </p>
            </div>

            {/* Product Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {classicMenProducts.map((product, index) => (
                <ProductCard
                  key={index}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  description={product.description}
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

export default PerfumeMenClassic;