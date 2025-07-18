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
            <div className="animate-pulse mb-8">
              <div className="w-24 h-24 bg-rose-gold/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                <div className="w-12 h-12 bg-rose-gold/40 rounded-full animate-ping"></div>
              </div>
            </div>
            
            <h2 className="text-3xl font-bold text-card-foreground mb-6">
              Coming Soon
            </h2>
            
            <p className="text-xl text-card-foreground/80 mb-8 leading-relaxed">
              Our exclusive women's outfit collection is being carefully curated with the finest materials 
              and latest fashion trends. These products will appear soon... as soon as possible.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-accent/10 rounded-lg p-6 border border-accent/20">
                <h3 className="text-lg font-semibold text-card-foreground mb-2">Elegant Dresses</h3>
                <p className="text-card-foreground/70">Sophistication redefined</p>
              </div>
              <div className="bg-accent/10 rounded-lg p-6 border border-accent/20">
                <h3 className="text-lg font-semibold text-card-foreground mb-2">Casual Chic</h3>
                <p className="text-card-foreground/70">Effortless style</p>
              </div>
              <div className="bg-accent/10 rounded-lg p-6 border border-accent/20">
                <h3 className="text-lg font-semibold text-card-foreground mb-2">Accessories</h3>
                <p className="text-card-foreground/70">Perfect finishing touches</p>
              </div>
            </div>
            
            <div className="inline-flex items-center justify-center px-6 py-3 bg-gradient-luxury rounded-full text-white font-semibold">
              <span className="animate-pulse mr-2">⏰</span>
              Launching Very Soon
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WomensOutfit;