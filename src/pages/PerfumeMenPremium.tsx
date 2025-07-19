import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import perfumeMidnight from "@/assets/perfume-midnight.jpg";
import perfumeAshRose from "@/assets/perfume-ash-rose.jpg";
import perfumeChocoDelight from "@/assets/perfume-choco-delight.jpg";

const PerfumeMenPremium = () => {
  const premiumMenProducts = [
    {
      name: "Royal Oud Majesty",
      price: "₹18,500",
      image: perfumeMidnight,
      description: "An opulent blend of rare oud, saffron, and black rose - the pinnacle of masculine luxury.",
      featured: true
    },
    {
      name: "Ash of Rose",
      price: "₹16,800",
      image: perfumeAshRose,
      description: "A sophisticated blend of smoky ash and delicate rose petals with warm amber undertones.",
    },
    {
      name: "Choco Delight",
      price: "₹17,200",
      image: perfumeChocoDelight,
      description: "Rich dark chocolate notes with hints of vanilla and warm spices for the modern gentleman.",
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
                Men's Premium
                <span className="block bg-gradient-luxury bg-clip-text text-transparent">
                  Collection
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Discover our exclusive premium fragrances crafted for the distinguished gentleman.
              </p>
            </div>

            {/* Product Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {premiumMenProducts.map((product, index) => (
                <ProductCard
                  key={index}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  description={product.description}
                  featured={product.featured}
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

export default PerfumeMenPremium;