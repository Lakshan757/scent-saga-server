import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import perfumeRose from "@/assets/perfume-rose.jpg";
import perfumeAmber from "@/assets/perfume-amber.jpg";
import perfumeMidnight from "@/assets/perfume-midnight.jpg";

const PerfumeWomenPremium = () => {
  const premiumWomenProducts = [
    {
      name: "Vennila Mist",
      price: "₹19,200",
      image: perfumeRose,
      description: "Moon & vanilla color theme with light brown design bottle - celestial vanilla essence with lunar mystique.",
      featured: true,
      theme: "vanilla"
    },
    {
      name: "Pearl Drift",
      price: "₹17,800",
      image: perfumeAmber,
      description: "Milk & pearl design bottle - luxurious creamy notes with lustrous pearl essence for timeless elegance.",
      theme: "pearl"
    },
    {
      name: "Cherry Luxe",
      price: "₹18,600",
      image: perfumeMidnight,
      description: "Fruit theme with multicolor fruit design bottle - vibrant cherry and mixed fruit symphony.",
      theme: "fruit"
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