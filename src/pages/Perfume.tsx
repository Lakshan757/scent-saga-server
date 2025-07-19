import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const PerfumePage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-20">
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            {/* Header */}
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Perfume
                <span className="block bg-gradient-luxury bg-clip-text text-transparent">
                  Collections
                </span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Discover our exquisite range of classic and premium fragrances for men and women.
              </p>
            </div>

            {/* Category Grid */}
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Men's Perfume */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-center text-foreground mb-6">Men's Collection</h3>
                
                {/* Premium Men's */}
                <Link to="/perfume/men/premium" className="group block">
                  <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20 p-8 h-48 flex flex-col justify-between hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                    <div className="text-center">
                      <div className="w-12 h-12 mx-auto mb-3 bg-gradient-luxury rounded-full flex items-center justify-center">
                        <span className="text-xl">👑</span>
                      </div>
                      <h4 className="text-lg font-bold text-foreground mb-2">Premium Collection</h4>
                      <p className="text-sm text-muted-foreground">3 Exclusive Fragrances</p>
                    </div>
                    <div className="text-center">
                      <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium group-hover:bg-primary group-hover:text-white transition-colors">
                        Explore →
                      </span>
                    </div>
                  </div>
                </Link>

                {/* Classic Men's */}
                <Link to="/perfume/men/classic" className="group block">
                  <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-100 to-gray-100 dark:from-slate-900/20 dark:to-gray-900/20 p-8 h-48 flex flex-col justify-between hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                    <div className="text-center">
                      <div className="w-12 h-12 mx-auto mb-3 bg-gradient-luxury rounded-full flex items-center justify-center">
                        <span className="text-xl">🎩</span>
                      </div>
                      <h4 className="text-lg font-bold text-foreground mb-2">Classic Collection</h4>
                      <p className="text-sm text-muted-foreground">Timeless Fragrances</p>
                    </div>
                    <div className="text-center">
                      <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium group-hover:bg-primary group-hover:text-white transition-colors">
                        Explore →
                      </span>
                    </div>
                  </div>
                </Link>
              </div>

              {/* Women's Perfume */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-center text-foreground mb-6">Women's Collection</h3>
                
                {/* Premium Women's */}
                <Link to="/perfume/women/premium" className="group block">
                  <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-pink-100 to-rose-100 dark:from-pink-900/20 dark:to-rose-900/20 p-8 h-48 flex flex-col justify-between hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                    <div className="text-center">
                      <div className="w-12 h-12 mx-auto mb-3 bg-gradient-luxury rounded-full flex items-center justify-center">
                        <span className="text-xl">💎</span>
                      </div>
                      <h4 className="text-lg font-bold text-foreground mb-2">Premium Collection</h4>
                      <p className="text-sm text-muted-foreground">3 Luxurious Fragrances</p>
                    </div>
                    <div className="text-center">
                      <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium group-hover:bg-primary group-hover:text-white transition-colors">
                        Explore →
                      </span>
                    </div>
                  </div>
                </Link>

                {/* Classic Women's */}
                <Link to="/perfume/women/classic" className="group block">
                  <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-purple-100 to-violet-100 dark:from-purple-900/20 dark:to-violet-900/20 p-8 h-48 flex flex-col justify-between hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                    <div className="text-center">
                      <div className="w-12 h-12 mx-auto mb-3 bg-gradient-luxury rounded-full flex items-center justify-center">
                        <span className="text-xl">🌸</span>
                      </div>
                      <h4 className="text-lg font-bold text-foreground mb-2">Classic Collection</h4>
                      <p className="text-sm text-muted-foreground">Elegant Fragrances</p>
                    </div>
                    <div className="text-center">
                      <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium group-hover:bg-primary group-hover:text-white transition-colors">
                        Explore →
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default PerfumePage;