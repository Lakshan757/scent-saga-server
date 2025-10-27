import { ShoppingCart, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { useCart } from "@/hooks/useCart";
import { toast } from "sonner";

interface OutfitCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: 'men' | 'women';
  featured?: boolean;
}

const OutfitCard = ({ id, name, price, image, description, category, featured }: OutfitCardProps) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      name,
      price,
      image,
      category,
    });
    toast.success(`${name} added to cart!`);
  };

  return (
    <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-500 border-border/50 bg-card">
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {featured && (
          <div className="absolute top-4 right-4 bg-gradient-luxury text-white px-3 py-1 rounded-full flex items-center gap-1 text-sm font-medium">
            <Sparkles className="h-3 w-3" />
            Featured
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      
      <CardContent className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
          {name}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {description}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold bg-gradient-luxury bg-clip-text text-transparent">
            ₹{price}
          </span>
          
          <Button
            onClick={handleAddToCart}
            className="bg-gradient-luxury hover:opacity-90 transition-opacity"
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Add to Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default OutfitCard;
