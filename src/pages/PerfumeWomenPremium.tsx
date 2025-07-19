import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import perfumeRose from "@/assets/perfume-rose.jpg";
import perfumeAmber from "@/assets/perfume-amber.jpg";
import perfumeMidnight from "@/assets/perfume-midnight.jpg";

const PerfumeWomenPremium = () => {
  const premiumWomenProducts = [
    {
      name: "Empress Rose Royale",
      price: "₹19,200",
      image: perfumeRose,
      description: "Luxurious Bulgarian rose with rare white truffle and diamond dust essence.",
      featured: true
    },
    {
      name: "Golden Goddess",
      price: "₹17,800",
      image: perfumeAmber,
      description: "Opulent amber and gold leaf with precious jasmine and vanilla orchid.",
    },
    {
      name: "Midnight Enchantress",
      price: "₹18,600",
      image: perfumeMidnight,
      description: "Mysterious night-blooming cereus with black pearl and silk musk.",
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
                Women's Premium
                <span className="block bg-gradient-luxury bg-clip-text text-transparent">
                  Collection
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Exquisite premium fragrances designed for the sophisticated and elegant woman.
              </p>
            </div>

            {/* Product Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {premiumWomenProducts.map((product, index) => (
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

export default PerfumeWomenPremium;