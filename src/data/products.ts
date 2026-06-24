import heroImg from '../assets/images/hero.png';
import catCottonImg from '../assets/images/cat-cotton.png';
import catWashWearImg from '../assets/images/cat-wash-wear.png';
import catLuxuryImg from '../assets/images/cat-luxury.png';
import catPremiumImg from '../assets/images/cat-premium.png';
import prodWhiteImg from '../assets/images/prod-white.png';
import prodNavyImg from '../assets/images/prod-navy.png';
import prodBlackImg from '../assets/images/prod-black.png';
import prodGreyImg from '../assets/images/prod-grey.png';
import prodBrownImg from '../assets/images/prod-brown.png';

export interface Variant {
  id: string;
  colorName: string;
  colorHex: string;
  imageUrl: string;
}

export interface Product {
  id: string;
  title: string;
  basePrice: number;
  category: string;
  isNewArrival: boolean;
  variants: Variant[];
}

const defaultVariants: Variant[] = [
  { id: 'v1', colorName: 'Crisp White', colorHex: '#ffffff', imageUrl: prodWhiteImg },
  { id: 'v2', colorName: 'Midnight Navy', colorHex: '#1a202c', imageUrl: prodNavyImg },
  { id: 'v3', colorName: 'Pure Black', colorHex: '#000000', imageUrl: prodBlackImg },
  { id: 'v4', colorName: 'Cloud Grey', colorHex: '#e2e8f0', imageUrl: prodGreyImg },
  { id: 'v5', colorName: 'Coffee Brown', colorHex: '#4a3022', imageUrl: prodBrownImg },
];

export const mockProducts: Product[] = [
  { id: 'p1', title: 'Imperial Classic', basePrice: 5950, category: 'summer-collection', isNewArrival: true, variants: defaultVariants },
  { id: 'p2', title: 'Royal Touch', basePrice: 6200, category: 'summer-collection', isNewArrival: true, variants: defaultVariants },
  { id: 'p3', title: 'Breeze Cotton', basePrice: 4800, category: 'cotton', isNewArrival: false, variants: defaultVariants.slice(0, 4) },
  { id: 'p4', title: 'Summer Breeze', basePrice: 5100, category: 'cotton', isNewArrival: false, variants: defaultVariants },
  { id: 'p5', title: 'Signature Wash & Wear', basePrice: 4500, category: 'wash-wear', isNewArrival: true, variants: defaultVariants },
  { id: 'p6', title: 'Everyday Classic', basePrice: 4200, category: 'wash-wear', isNewArrival: false, variants: defaultVariants.slice(1) },
  { id: 'p7', title: 'Riviera Exquisite', basePrice: 9500, category: 'luxury', isNewArrival: true, variants: defaultVariants },
  { id: 'p8', title: 'Heritage Collection', basePrice: 8800, category: 'luxury', isNewArrival: false, variants: defaultVariants },
  { id: 'p9', title: 'Presidential Suiting', basePrice: 12500, category: 'premium-suiting', isNewArrival: true, variants: defaultVariants },
  { id: 'p10', title: 'Executive Choice', basePrice: 11000, category: 'premium-suiting', isNewArrival: false, variants: defaultVariants },
  { id: 'p11', title: 'All Season Comfort', basePrice: 5500, category: 'all-season', isNewArrival: false, variants: defaultVariants },
  { id: 'p12', title: 'Year Round Essential', basePrice: 5200, category: 'all-season', isNewArrival: false, variants: defaultVariants },
  { id: 'p13', title: 'Majestic Blend', basePrice: 6800, category: 'summer-collection', isNewArrival: true, variants: defaultVariants },
  { id: 'p14', title: 'Supreme Wash & Wear', basePrice: 4900, category: 'wash-wear', isNewArrival: false, variants: defaultVariants },
  { id: 'p15', title: 'Elite Cotton', basePrice: 5400, category: 'cotton', isNewArrival: true, variants: defaultVariants },
  { id: 'p16', title: 'Crown Luxury', basePrice: 10500, category: 'luxury', isNewArrival: false, variants: defaultVariants },
];
