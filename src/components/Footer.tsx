import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import bambooLogo from "@/assets/bamboo-logo.png";

const Footer = () => {
  return (
    <footer className="bg-white text-black py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <img src={bambooLogo} alt="Bamboo Petals Logo" className="w-8 h-8 rounded-full object-cover" />
              <span className="text-2xl font-bold text-black">
                Bamboo Petals
              </span>
            </div>
            <p className="text-black mb-6">
              Elevate your everyday. Unveil your signature through mindfully 
              crafted fragrances that honor nature's wisdom.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="text-black hover:text-gold">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-black hover:text-gold">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-black hover:text-gold">
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-black">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="/" className="text-black hover:text-gold transition-colors">Home</a></li>
              <li><a href="/explore" className="text-black hover:text-gold transition-colors">Explore</a></li>
              <li><a href="/fragrance" className="text-black hover:text-gold transition-colors">Fragrance</a></li>
              <li><a href="/cart" className="text-black hover:text-gold transition-colors">Cart</a></li>
              <li><a href="/about" className="text-black hover:text-gold transition-colors">About</a></li>
              <li><a href="/contact" className="text-black hover:text-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-black">Customer Service</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-black hover:text-gold transition-colors">Shipping Info</a></li>
              <li><a href="#" className="text-black hover:text-gold transition-colors">Returns</a></li>
              <li><a href="/size-guide" className="text-black hover:text-gold transition-colors">Size Guide</a></li>
              <li><a href="#" className="text-black hover:text-gold transition-colors">Care Instructions</a></li>
              <li><a href="#" className="text-black hover:text-gold transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-black">Get in Touch</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-gold" />
                <span className="text-black">Ganapathy, Coimbatore</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-gold" />
                <span className="text-black">+91 6369011364</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-gold" />
                <span className="text-black">bamboopetals@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-black/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-black mb-4 md:mb-0">
              © 2024 Bamboo Petals. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-black hover:text-gold transition-colors">Privacy Policy</a>
              <a href="#" className="text-black hover:text-gold transition-colors">Terms of Service</a>
              <a href="#" className="text-black hover:text-gold transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;