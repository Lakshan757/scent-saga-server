import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/contexts/AuthContext";
import { AuthModal } from "@/components/AuthModal";
import { useState } from "react";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  category: string;
  featured?: boolean;
}

const ProductCard = ({ id, name, price, originalPrice, image, description, category, featured = false }: ProductCardProps) => {
  const { addToCart, loading } = useCart();
  const { currentUser } = useAuth();
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const handleAddToCart = () => {
    if (!currentUser) {
      setAuthModalOpen(true);
      return;
    }

    addToCart({
      name,
      price,
      image,
      category
    });
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        whileHover={{ y: -8, rotateY: 5 }}
        className="group"
      >
        <Card className={`hover:shadow-luxury transition-all duration-700 transform bg-gradient-card overflow-hidden animate-float-fast hover-glow glass-effect backdrop-blur-sm ${featured ? 'ring-2 ring-bamboo-green/50 animate-glow' : ''}`}>
      <CardContent className="p-0 relative">
        {/* Image Container */}
        <div className="relative overflow-hidden">
          <img 
            src={image} 
            alt={name}
            className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2"
          />
          {featured && (
            <div className="absolute top-4 right-4 bg-bamboo-green text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold animate-bounce-in animate-pulse-scale">
              Featured
            </div>
          )}
          
          {/* Overlay Actions */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-3">
            <Button size="icon" className="rounded-full bg-bamboo-green hover:bg-bamboo-green/90 text-primary-foreground animate-bounce-in animate-delay-100 hover-float">
              <Heart className="h-4 w-4" />
            </Button>
            <Button size="icon" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground animate-bounce-in animate-delay-200 hover-float">
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 animate-slide-up">
          <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-bamboo-green transition-all duration-300 animate-float-fast">
            {name}
          </h3>
          <p className="text-muted-foreground mb-4 line-clamp-2 animate-slide-up animate-delay-100">
            {description}
          </p>
          
          <div className="flex items-center justify-between animate-slide-up animate-delay-200">
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-bamboo-green to-primary bg-clip-text text-transparent animate-gradient-shift">
                ₹{price}
              </span>
              {originalPrice && (
                <p className="text-sm text-muted-foreground line-through animate-slide-up animate-delay-300">₹{originalPrice}</p>
              )}
            </div>
            <Button 
              variant="outline" 
              onClick={handleAddToCart}
              disabled={loading}
              className="opacity-0 group-hover:opacity-100 transition-all duration-500 hover-float hover:bg-bamboo-green hover:text-primary-foreground animate-bounce-in"
            >
              {loading ? 'Adding...' : 'Add to Cart'}
            </Button>
          </div>
        </div>

        {/* Enhanced Shimmer Effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-bamboo-green/20 to-transparent transform -skew-x-12 animate-shimmer"></div>
        </div>
        
        {/* Floating Particles Effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
          <div className="absolute top-4 left-4 w-2 h-2 bg-bamboo-light rounded-full animate-float animate-delay-100"></div>
          <div className="absolute top-8 right-8 w-1 h-1 bg-bamboo-green rounded-full animate-float-slow animate-delay-200"></div>
          <div className="absolute bottom-8 left-8 w-1.5 h-1.5 bg-bamboo-light rounded-full animate-float-fast animate-delay-300"></div>
        </div>
      </CardContent>
    </Card>
      </motion.div>
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </>
  );
};

export default ProductCard;