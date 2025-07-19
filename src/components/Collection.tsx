import { Link } from "react-router-dom";
import perfumeCollection from "@/assets/perfume-collection.jpg";

const Collection = () => {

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

        {/* Collection Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Perfume Slot */}
          <Link to="/perfume" className="group">
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20 p-8 h-64 flex flex-col justify-between hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-luxury rounded-full flex items-center justify-center">
                  <span className="text-2xl">🌸</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Perfume Collection</h3>
                <p className="text-sm text-muted-foreground">Classic & Premium Fragrances</p>
              </div>
              <div className="text-center">
                <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium group-hover:bg-primary group-hover:text-white transition-colors">
                  Explore Now →
                </span>
              </div>
            </div>
          </Link>

          {/* Men's Outfits Slot */}
          <Link to="/mens-outfits" className="group">
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20 p-8 h-64 flex flex-col justify-between hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-luxury rounded-full flex items-center justify-center">
                  <span className="text-2xl">👔</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Men's Outfits</h3>
                <p className="text-sm text-muted-foreground">Coming Soon Experience</p>
              </div>
              <div className="text-center">
                <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium group-hover:bg-primary group-hover:text-white transition-colors">
                  Explore Now →
                </span>
              </div>
            </div>
          </Link>

          {/* Women's Outfits Slot */}
          <Link to="/womens-outfits" className="group">
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-pink-100 to-rose-100 dark:from-pink-900/20 dark:to-rose-900/20 p-8 h-64 flex flex-col justify-between hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-luxury rounded-full flex items-center justify-center">
                  <span className="text-2xl">👗</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Women's Outfits</h3>
                <p className="text-sm text-muted-foreground">Coming Soon Experience</p>
              </div>
              <div className="text-center">
                <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium group-hover:bg-primary group-hover:text-white transition-colors">
                  Explore Now →
                </span>
              </div>
            </div>
          </Link>

          {/* Luxury Gifts Slot */}
          <Link to="/luxury-gifts" className="group">
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-amber-100 to-yellow-100 dark:from-amber-900/20 dark:to-yellow-900/20 p-8 h-64 flex flex-col justify-between hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-luxury rounded-full flex items-center justify-center">
                  <span className="text-2xl">🎁</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Luxury Gifts</h3>
                <p className="text-sm text-muted-foreground">Coming Soon Experience</p>
              </div>
              <div className="text-center">
                <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium group-hover:bg-primary group-hover:text-white transition-colors">
                  Explore Now →
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Collection;