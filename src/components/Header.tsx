import { ShoppingBag, Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <img 
              src="/lovable-uploads/9167f0f5-7e66-4a76-8b0b-5dc6fc532137.png" 
              alt="Bamboo Petal Logo" 
              className="w-10 h-10 object-cover rounded-full border-2 border-primary/20"
            />
            <span className="text-2xl font-bold bg-gradient-luxury bg-clip-text text-transparent">
              Bamboo Petals
            </span>
          </Link>

          {/* Navigation - hidden on mobile */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-foreground hover:text-primary transition-colors font-medium">
              Home
            </Link>
            <Link to="/explore" className="text-foreground hover:text-primary transition-colors font-medium">
              Explore
            </Link>
            <Link to="/fragrance" className="text-foreground hover:text-primary transition-colors font-medium">
              Fragrance
            </Link>
            <Link to="/cart" className="text-foreground hover:text-primary transition-colors font-medium">
              Cart
            </Link>
            <Link to="/about" className="text-foreground hover:text-primary transition-colors font-medium">
              About
            </Link>
            <Link to="/contact" className="text-foreground hover:text-primary transition-colors font-medium">
              Contact
            </Link>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <Search className="h-5 w-5" />
            </Button>
            <Link to="/profile">
              <Button variant="ghost" size="icon">
                <div className="w-5 h-5 bg-gradient-luxury rounded-full"></div>
              </Button>
            </Link>
            <Link to="/cart">
              <Button variant="ghost" size="icon">
                <ShoppingBag className="h-5 w-5" />
              </Button>
            </Link>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;