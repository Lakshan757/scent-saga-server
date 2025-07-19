import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import perfumeMidnight from "@/assets/perfume-midnight.jpg";
import perfumeAmber from "@/assets/perfume-amber.jpg";
import perfumeRose from "@/assets/perfume-rose.jpg";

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
      name: "Emperor's Legacy",
      price: "₹16,800",
      image: perfumeAmber,
      description: "Sophisticated amber and sandalwood with hints of bergamot and precious spices.",
    },
    {
      name: "Midnight Sovereign",
      price: "₹17,200",
      image: perfumeRose,
      description: "A powerful evening fragrance with dark chocolate, tobacco, and leather notes.",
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