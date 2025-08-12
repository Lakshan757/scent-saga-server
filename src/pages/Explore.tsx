import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const Explore = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-20">
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 font-serif">
                Choose Your
                <span className="block bg-gradient-luxury bg-clip-text text-transparent">
                  Experience
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Discover our luxury collections curated for the modern lifestyle.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
              {/* Men's Outfit Option */}
              <Link to="/mens-outfits" className="group">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-100 to-blue-100 dark:from-slate-800 dark:to-blue-900 p-12 h-80 flex flex-col justify-between hover:scale-105 transition-all duration-500 shadow-2xl hover:shadow-3xl">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-charcoal to-sage rounded-full flex items-center justify-center">
                      <span className="text-3xl">🤵</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 font-serif">Men's Outfit</h2>
                    <p className="text-muted-foreground">Sophisticated luxury for the modern gentleman</p>
                  </div>
                  <div className="text-center">
                    <span className="inline-block px-6 py-3 bg-primary/10 text-primary rounded-full font-medium group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      Explore Men's Luxury Collection →
                    </span>
                  </div>
                </div>
              </Link>

              {/* Women's Outfit Option */}
              <Link to="/womens-outfits" className="group">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-rose-100 to-pink-100 dark:from-rose-800 dark:to-pink-900 p-12 h-80 flex flex-col justify-between hover:scale-105 transition-all duration-500 shadow-2xl hover:shadow-3xl">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-sage to-bamboo rounded-full flex items-center justify-center">
                      <span className="text-3xl">👩‍🎨</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 font-serif">Women's Outfit</h2>
                    <p className="text-muted-foreground">Elegant sophistication for the discerning woman</p>
                  </div>
                  <div className="text-center">
                    <span className="inline-block px-6 py-3 bg-primary/10 text-primary rounded-full font-medium group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      Explore Women's Luxury Collection →
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default Explore;