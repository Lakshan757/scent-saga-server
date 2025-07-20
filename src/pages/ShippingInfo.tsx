import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Package, Truck, Clock, Shield, Globe, Gift } from "lucide-react";

const ShippingInfo = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 bg-gradient-cosmic text-white">
        <div className="container mx-auto px-6 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Shipping
              <span className="block bg-gradient-rainbow bg-clip-text text-transparent">
                Information
              </span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Fast, secure, and reliable delivery of your luxury fragrances worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Shipping Details */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            
            {/* Shipping Options */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              <div className="bg-card rounded-2xl p-8 shadow-cosmic">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-6">
                  <Truck className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">Standard Delivery</h3>
                <p className="text-muted-foreground mb-4">
                  5-7 business days delivery for most locations across India.
                </p>
                <div className="text-lg font-semibold text-primary">₹99</div>
              </div>

              <div className="bg-card rounded-2xl p-8 shadow-cosmic">
                <div className="w-16 h-16 bg-gradient-luxury rounded-full flex items-center justify-center mb-6">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">Express Delivery</h3>
                <p className="text-muted-foreground mb-4">
                  2-3 business days delivery for urgent orders.
                </p>
                <div className="text-lg font-semibold text-primary">₹199</div>
              </div>

              <div className="bg-card rounded-2xl p-8 shadow-cosmic">
                <div className="w-16 h-16 bg-gradient-ocean rounded-full flex items-center justify-center mb-6">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">Premium Secure</h3>
                <p className="text-muted-foreground mb-4">
                  1-2 business days with signature confirmation and insurance.
                </p>
                <div className="text-lg font-semibold text-primary">₹399</div>
              </div>
            </div>

            {/* Delivery Information */}
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-8">Delivery Zones</h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-3 h-3 bg-gradient-primary rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Metro Cities</h4>
                      <p className="text-muted-foreground">
                        Mumbai, Delhi, Bangalore, Chennai, Kolkata, Hyderabad - 1-3 business days
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-3 h-3 bg-gradient-luxury rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Tier 1 Cities</h4>
                      <p className="text-muted-foreground">
                        Pune, Ahmedabad, Jaipur, Lucknow, Kanpur - 2-4 business days
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-3 h-3 bg-gradient-ocean rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Tier 2 & 3 Cities</h4>
                      <p className="text-muted-foreground">
                        All other serviceable locations - 3-7 business days
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-3 h-3 bg-gradient-cosmic rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">International</h4>
                      <p className="text-muted-foreground">
                        Selected countries - 7-15 business days (customs may apply)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-foreground mb-8">Shipping Policies</h2>
                <div className="bg-gradient-card rounded-2xl p-6 space-y-4">
                  <div className="flex items-center space-x-3">
                    <Package className="h-5 w-5 text-primary" />
                    <span className="text-foreground">Free shipping on orders above ₹2,499</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Shield className="h-5 w-5 text-primary" />
                    <span className="text-foreground">Secure packaging with tracking</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Globe className="h-5 w-5 text-primary" />
                    <span className="text-foreground">International shipping available</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Gift className="h-5 w-5 text-primary" />
                    <span className="text-foreground">Gift wrapping service available</span>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-card rounded-2xl border-l-4 border-primary">
                  <h4 className="font-semibold text-foreground mb-2">Important Note</h4>
                  <p className="text-muted-foreground text-sm">
                    Delivery times may vary during festive seasons, weekends, or due to unforeseen circumstances. 
                    We'll keep you updated via SMS and email throughout the delivery process.
                  </p>
                </div>
              </div>
            </div>

            {/* Return Policy */}
            <div className="mt-16 bg-gradient-rainbow rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold text-white mb-4">Easy Returns</h3>
              <p className="text-white/90 text-lg">
                Not satisfied? Return within 30 days for a full refund. No questions asked.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ShippingInfo;