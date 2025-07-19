import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import perfumeRose from "@/assets/perfume-rose.jpg";
import perfumeAmber from "@/assets/perfume-amber.jpg";
import perfumeMidnight from "@/assets/perfume-midnight.jpg";

const PerfumeWomenClassic = () => {
  const classicWomenProducts = [
    {
      name: "Garden Rose",
      price: "₹6,800",
      image: perfumeRose,
      description: "Fresh garden roses with morning dew and soft white musk.",
    },
    {
      name: "Floral Dreams",
      price: "₹7,200",
      image: perfumeAmber,
      description: "Delicate blend of lily, jasmine, and peony with vanilla base.",
    },
    {
      name: "Citrus Blossom",
      price: "₹6,500",
      image: perfumeMidnight,
      description: "Bright citrus fruits with orange blossom and light amber.",
    },
    {
      name: "Sweet Memories",
      price: "₹7,500",
      image: perfumeRose,
      description: "Nostalgic blend of violet, iris, and powdery musk.",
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