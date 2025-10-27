import outfitMenCasual from "@/assets/outfit-men-bamboo-casual.jpg";
import outfitMenFormal from "@/assets/outfit-men-bamboo-formal.jpg";
import outfitMenActive from "@/assets/outfit-men-bamboo-active.jpg";
import outfitWomenDress from "@/assets/outfit-women-bamboo-dress.jpg";
import outfitWomenEvening from "@/assets/outfit-women-bamboo-evening.jpg";
import outfitWomenCasual from "@/assets/outfit-women-bamboo-casual.jpg";

export interface Outfit {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: 'men' | 'women';
  type: 'casual' | 'formal' | 'active' | 'evening';
  featured?: boolean;
}

export const outfits: Outfit[] = [
  // Men's Collection
  {
    id: 'bamboo-serenity-casual',
    name: 'Bamboo Serenity Set',
    price: 4500,
    image: outfitMenCasual,
    description: 'Natural linen ensemble with bamboo leaf embroidery. Perfect blend of comfort and elegance.',
    category: 'men',
    type: 'casual',
    featured: true
  },
  {
    id: 'jade-petal-formal',
    name: 'Jade Petal Formal',
    price: 8500,
    image: outfitMenFormal,
    description: 'Premium bamboo fiber suit with silk tie featuring delicate petal patterns.',
    category: 'men',
    type: 'formal',
    featured: true
  },
  {
    id: 'forest-breeze-active',
    name: 'Forest Breeze Active',
    price: 3500,
    image: outfitMenActive,
    description: 'Eco-friendly athletic wear with bamboo leaf motif. Sustainable style meets performance.',
    category: 'men',
    type: 'active'
  },

  // Women's Collection
  {
    id: 'bamboo-grace-dress',
    name: 'Bamboo Grace Maxi',
    price: 6500,
    image: outfitWomenDress,
    description: 'Flowing dress adorned with hand-embroidered bamboo petals. Natural elegance redefined.',
    category: 'women',
    type: 'casual',
    featured: true
  },
  {
    id: 'emerald-petal-evening',
    name: 'Emerald Petal Evening',
    price: 9500,
    image: outfitWomenEvening,
    description: 'Luxury silk ensemble with bamboo petal pattern. Sophisticated evening wear.',
    category: 'women',
    type: 'evening',
    featured: true
  },
  {
    id: 'natural-harmony-set',
    name: 'Natural Harmony Set',
    price: 5500,
    image: outfitWomenCasual,
    description: 'Sustainable bamboo fiber outfit with organic design. Comfort meets conscious fashion.',
    category: 'women',
    type: 'casual'
  }
];

export const getOutfitsByCategory = (category: Outfit['category']) => 
  outfits.filter(outfit => outfit.category === category);

export const getFeaturedOutfits = () => 
  outfits.filter(outfit => outfit.featured);

export const getOutfitById = (id: string) => 
  outfits.find(outfit => outfit.id === id);
