import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import perfumeMidnight from "@/assets/perfume-midnight.jpg";
import perfumeAmber from "@/assets/perfume-amber.jpg";
import perfumeRose from "@/assets/perfume-rose.jpg";

const PerfumeMenClassic = () => {
  const classicMenProducts = [
    {
      name: "Gentleman's Choice",
      price: "₹8,500",
      image: perfumeMidnight,
      description: "A timeless blend of citrus, lavender, and cedar - perfect for everyday elegance.",
    },
    {
      name: "Classic Woods",
      price: "₹9,200",
      image: perfumeAmber,
      description: "Traditional woody fragrance with oakmoss, pine, and subtle vanilla undertones.",
    },
    {
      name: "Heritage Spice",
      price: "₹7,800",
      image: perfumeRose,
      description: "Classic spicy cologne with cardamom, black pepper, and warm amber base.",
    },
    {
      name: "Urban Classic",
      price: "₹8,800",
      image: perfumeMidnight,
      description: "Modern interpretation of classic masculinity with fresh bergamot and musk.",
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