import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import perfumeRose from "@/assets/perfume-rose.jpg";
import perfumeAmber from "@/assets/perfume-amber.jpg";
import perfumeMidnight from "@/assets/perfume-midnight.jpg";

const PerfumeWomenClassic = () => {
  const classicWomenProducts = [
    {
      name: "Resert Rose",
      price: "₹6,800",
      image: perfumeRose,
      description: "Lavender, purple & violet rose petals design bottle - enchanting floral bouquet with desert mystique.",
      theme: "lavender"
    },
    {
      name: "Hazel Bloom",
      price: "₹7,200",
      image: perfumeAmber,
      description: "Cookies & chocolate theme with mixed brown colors - elegant bottle design to impress with sweet sophistication.",
      theme: "hazel"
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
                Women's Classic
                <span className="block bg-gradient-luxury bg-clip-text text-transparent">
                  Collection
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Timeless and elegant fragrances that capture the essence of feminine grace.
              </p>
            </div>

            {/* Product Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {classicWomenProducts.map((product, index) => (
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

export default PerfumeWomenClassic;