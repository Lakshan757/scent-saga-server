import { ShoppingBag, Search, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/explore", label: "Explore" },
    { path: "/fragrance", label: "Fragrance" },
    { path: "/cart", label: "Cart" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-b border-border/50 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="relative">
              <img 
                src="/lovable-uploads/9167f0f5-7e66-4a76-8b0b-5dc6fc532137.png" 
                alt="Bamboo Petal Logo" 
                className="w-9 h-9 sm:w-10 sm:h-10 object-cover rounded-full border-2 border-bamboo-green/30 group-hover:border-bamboo-green/60 transition-all duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 rounded-full bg-bamboo-green/20 opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300" />
            </div>
            <span className="text-xl sm:text-2xl font-bold bg-gradient-luxury bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
              Bamboo Petals
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-3 lg:px-4 py-2 text-sm lg:text-base font-medium transition-all duration-300 rounded-lg group ${
                  isActive(link.path)
                    ? "text-bamboo-green"
                    : "text-foreground hover:text-bamboo-green"
                }`}
              >
                {link.label}
                <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-bamboo transform origin-left transition-transform duration-300 ${
                  isActive(link.path) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`} />
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <Button 
              variant="ghost" 
              size="icon" 
              className="hidden sm:flex hover:bg-bamboo-light/20 hover:text-bamboo-green transition-all duration-300 hover:scale-110"
            >
              <Search className="h-5 w-5" />
            </Button>
            
            <Link to="/profile">
              <Button 
                variant="ghost" 
                size="icon"
                className="hover:scale-110 transition-transform duration-300"
              >
                <div className="w-5 h-5 bg-gradient-luxury rounded-full shadow-glow" />
              </Button>
            </Link>
            
            <Link to="/cart">
              <Button 
                variant="ghost" 
                size="icon"
                className="relative hover:bg-bamboo-light/20 hover:text-bamboo-green transition-all duration-300 hover:scale-110"
              >
                <ShoppingBag className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-bamboo-green text-white text-xs rounded-full flex items-center justify-center font-bold shadow-md">
                  0
                </span>
              </Button>
            </Link>
            
            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="md:hidden hover:bg-bamboo-light/20 hover:text-bamboo-green transition-all duration-300"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] sm:w-[350px]">
                <SheetHeader>
                  <SheetTitle className="text-left flex items-center space-x-2">
                    <img 
                      src="/lovable-uploads/9167f0f5-7e66-4a76-8b0b-5dc6fc532137.png" 
                      alt="Logo" 
                      className="w-8 h-8 rounded-full"
                    />
                    <span className="bg-gradient-luxury bg-clip-text text-transparent">
                      Menu
                    </span>
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col space-y-1 mt-8">
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`px-4 py-3 text-base font-medium rounded-lg transition-all duration-300 ${
                        isActive(link.path)
                          ? "bg-gradient-bamboo text-white shadow-md"
                          : "text-foreground hover:bg-bamboo-light/20 hover:text-bamboo-green hover:translate-x-1"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;