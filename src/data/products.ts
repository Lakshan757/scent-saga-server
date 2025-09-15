import perfumeMidnight from "@/assets/perfume-midnight.jpg";
import perfumeAmber from "@/assets/perfume-amber.jpg";
import perfumeRose from "@/assets/perfume-rose.jpg";
import perfumeAshRose from "@/assets/perfume-ash-rose.jpg";
import perfumeChoco from "@/assets/perfume-choco-delight.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: 'men-premium' | 'women-premium' | 'men-classic' | 'women-classic';
  theme?: string;
  featured?: boolean;
}

export const products: Product[] = [
  // Men's Premium
  {
    id: 'ash-of-rose',
    name: 'Ash of Rose',
    price: 850,
    image: perfumeAshRose,
    description: 'A sophisticated blend of smoky undertones with delicate rose petals.',
    category: 'men-premium',
    theme: 'smoky',
    featured: true
  },
  {
    id: 'whishly-barrel',
    name: 'Whishly Barrel',
    price: 800,
    image: perfumeMidnight,
    description: 'Rich oak barrel essence with whiskey-inspired masculine notes.',
    category: 'men-premium',
    theme: 'oak'
  },
  {
    id: 'polar-mist',
    name: 'Polar Mist',
    price: 800,
    image: perfumeAmber,
    description: 'Cool, crisp fragrance with arctic freshness and icy sophistication.',
    category: 'men-premium',
    theme: 'frost'
  },

  // Women's Premium
  {
    id: 'vennila-mist',
    name: 'Vennila Mist',
    price: 850,
    image: perfumeRose,
    description: 'Ethereal vanilla clouds with soft floral undertones.',
    category: 'women-premium',
    theme: 'vanilla',
    featured: true
  },
  {
    id: 'pearl-drift',
    name: 'Pearl Drift',
    price: 800,
    image: perfumeAmber,
    description: 'Luminous pearl essence with oceanic elegance and grace.',
    category: 'women-premium',
    theme: 'pearl'
  },
  {
    id: 'cherry-luxe',
    name: 'Cherry Luxe',
    price: 750,
    image: perfumeRose,
    description: 'Luxurious cherry blossom with opulent floral richness.',
    category: 'women-premium',
    theme: 'cherry'
  },

  // Men's Classic
  {
    id: 'choco-delight',
    name: 'Choco Delight',
    price: 600,
    image: perfumeChoco,
    description: 'Rich cocoa and vanilla notes for sophisticated taste.',
    category: 'men-classic',
    theme: 'brown'
  },
  {
    id: 'dark-aura',
    name: 'Dark Aura',
    price: 650,
    image: perfumeMidnight,
    description: 'Mysterious and powerful masculine essence with charcoal undertones.',
    category: 'men-classic',
    theme: 'charcoal'
  },

  // Women's Classic
  {
    id: 'resert-rose',
    name: 'Resert Rose',
    price: 650,
    image: perfumeRose,
    description: 'Enchanting floral bouquet with desert mystique and rose petals.',
    category: 'women-classic',
    theme: 'lavender'
  },
  {
    id: 'hazel-bloom',
    name: 'Hazel Bloom',
    price: 650,
    image: perfumeAmber,
    description: 'Sweet sophistication with cookies & chocolate theme in elegant design.',
    category: 'women-classic',
    theme: 'hazel'
  }
];

export const getProductsByCategory = (category: Product['category']) => 
  products.filter(product => product.category === category);

export const getFeaturedProducts = () => 
  products.filter(product => product.featured);

export const getProductById = (id: string) => 
  products.find(product => product.id === id);