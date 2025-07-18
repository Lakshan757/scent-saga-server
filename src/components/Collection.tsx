import ProductCard from "./ProductCard";
import perfumeCollection from "@/assets/perfume-collection.jpg";
import perfumeMidnight from "@/assets/perfume-midnight.jpg";
import perfumeRose from "@/assets/perfume-rose.jpg";
import perfumeAmber from "@/assets/perfume-amber.jpg";

const Collection = () => {
  const products = [
    {
      name: "Midnight Elegance",
      price: "₹15,135",
      originalPrice: "$189",
      image: perfumeMidnight,
      description: "A sophisticated blend of bergamot, jasmine, and sandalwood that captures the essence of evening luxury.",
      featured: true
    },
    {
      name: "Rose Noir",
      price: "₹13,200",
      originalPrice: "$165",
      image: perfumeRose,
      description: "An enchanting floral fragrance with notes of Bulgarian rose, blackcurrant, and white musk.",
    },
    {
      name: "Amber Dreams",
      price: "₹16,800",
      originalPrice: "$210",
      image: perfumeAmber,
      description: "A warm, sensual scent featuring amber, vanilla, and precious woods from ancient forests.",
    },
    {
      name: "Crystal Dawn",
      price: "₹15,600",
      originalPrice: "$195",
      image: perfumeMidnight,
      description: "Fresh and invigorating with citrus top notes, lily of the valley, and clean oceanic undertones.",
    },
    {
      name: "Golden Sunset",
      price: "₹14,000",
      originalPrice: "$175",
      image: perfumeAmber,
      description: "A radiant fragrance that captures the warmth of golden hour with orange blossom and honey.",
    },
    {
      name: "Velvet Night",
      price: "₹17,600",
      originalPrice: "$220",
      image: perfumeRose,
      description: "Mysterious and alluring with deep purple florals, black tea, and smoky incense.",
    }
  ];

  return (
    <section id="collection" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our Exquisite
            <span className="block bg-gradient-luxury bg-clip-text text-transparent">
              Collection
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Each fragrance in our collection is meticulously crafted by master perfumers, 
            using only the finest ingredients sourced from the most prestigious regions worldwide.
          </p>
        </div>

        {/* Collection Image */}
        <div className="relative mb-16">
          <img 
            src={perfumeCollection} 
            alt="Perfume Collection" 
            className="w-full h-64 md:h-96 object-cover rounded-2xl shadow-luxury"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl flex items-end">
            <div className="text-white p-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-2">Handcrafted Excellence</h3>
              <p className="text-lg opacity-90">Where artistry meets fragrance</p>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <ProductCard
              key={index}
              name={product.name}
              price={product.price}
              originalPrice={product.originalPrice}
              image={product.image}
              description={product.description}
              featured={product.featured}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collection;