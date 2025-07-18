const WomensOutfit = () => {
  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Header Section */}
      <div className="h-96 relative overflow-hidden flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-white mb-4">
            WOMEN'S COLLECTION
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-rose-gold to-gold mx-auto"></div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-6 py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Women's Luxury
            <span className="block bg-gradient-to-r from-rose-gold to-gold bg-clip-text text-transparent">
              Collection
            </span>
          </h1>
          
          <div className="max-w-4xl mx-auto bg-card/20 backdrop-blur-lg rounded-2xl p-12 border border-border">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gold to-rose-gold bg-clip-text text-transparent">
                🌠 The Future Has Arrived — Almost.
              </h2>
              <div className="space-y-4 text-lg text-card-foreground/80 max-w-3xl mx-auto">
                <p>We're not just launching a product.</p>
                <p>We're launching an experience — designed for every generation, inspired by emotion, and built for the future.</p>
                <p className="text-xl font-semibold text-gold">Stay tuned. The evolution begins soon.</p>
              </div>
            </div>

            {/* Animated Loading */}
            <div className="mx-auto w-32 h-32 relative">
              <div className="absolute inset-0 border-4 border-gold/30 rounded-full animate-spin"></div>
              <div className="absolute inset-2 border-4 border-rose-gold/30 rounded-full animate-spin animate-reverse"></div>
              <div className="absolute inset-4 border-4 border-bamboo-green/30 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WomensOutfit;