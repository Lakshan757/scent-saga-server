import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, ShoppingCart } from "lucide-react";

interface ProductCardProps {
  name: string;
  price: string;
  originalPrice?: string;
  image: string;
  description: string;
  featured?: boolean;
}

const ProductCard = ({ name, price, originalPrice, image, description, featured = false }: ProductCardProps) => {
  return (
    <Card className={`group hover:shadow-luxury transition-all duration-500 transform hover:-translate-y-2 bg-gradient-card overflow-hidden ${featured ? 'ring-2 ring-gold/50' : ''}`}>
      <CardContent className="p-0">
        {/* Image Container */}
        <div className="relative overflow-hidden">
          <img 
            src={image} 
            alt={name}
            className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {featured && (
            <div className="absolute top-4 right-4 bg-gold text-primary px-3 py-1 rounded-full text-sm font-semibold">
              Featured
            </div>
          )}
          
          {/* Overlay Actions */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
            <Button variant="premium" size="icon" className="rounded-full">
              <Heart className="h-4 w-4" />
            </Button>
            <Button variant="luxury" size="icon" className="rounded-full">
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
            {name}
          </h3>
          <p className="text-muted-foreground mb-4 line-clamp-2">
            {description}
          </p>
          
          <div className="flex items-center justify-between">
            <div>
              <span className="text-2xl font-bold bg-gradient-luxury bg-clip-text text-transparent">
                {price}
              </span>
              {originalPrice && (
                <p className="text-sm text-muted-foreground line-through">{originalPrice}</p>
              )}
            </div>
            <Button variant="outline" className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Add to Cart
            </Button>
          </div>
        </div>

        {/* Shimmer Effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 animate-shimmer"></div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;