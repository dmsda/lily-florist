export type OccasionType = 
  | "Birthday"
  | "Anniversary"
  | "Graduation"
  | "Wedding"
  | "Romantic"
  | "Thank You"
  | "Congratulations"
  | "Sympathy";

export type FlowerType = 
  | "Lily"
  | "Rose"
  | "Peony"
  | "Tulip"
  | "Hydrangea"
  | "Carnation"
  | "Orchid"
  | "Mixed";

export type ColorTone = 
  | "Pink"
  | "White"
  | "Pastel"
  | "Cream"
  | "Peach"
  | "Red"
  | "Purple";

export interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  category: OccasionType;
  flowerType: FlowerType;
  colorTone: ColorTone;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  badge?: "Best Seller" | "New" | "Popular" | "Handcrafted" | "Limited";
  description: string;
  shortDescription: string;
  flowersIncluded: string[];
  sizes: ("Small" | "Medium" | "Large")[];
  dimensions: {
    Small: string;
    Medium: string;
    Large: string;
  };
  careTips: string[];
  available: boolean;
  isBestSeller?: boolean;
}

export interface Category {
  id: string;
  name: OccasionType;
  description: string;
  image: string;
  itemCount: number;
}

export interface Collection {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  tag: string;
  linkOccasion: OccasionType;
}

export interface CartItem {
  id: string; // generated unique id: `${productId}-${size}-${greetingCard}`
  productId: number;
  product: Product;
  size: "Small" | "Medium" | "Large";
  price: number;
  quantity: number;
  hasGreetingCard: boolean;
  greetingCardRecipient?: string;
  greetingCardMessage?: string;
  selectedColor?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  location: string;
  avatar: string;
  rating: number;
  comment: string;
  productName: string;
  date: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: "ordering" | "delivery" | "flower-care" | "payment";
}

export interface FilterState {
  search: string;
  category: OccasionType | "All";
  flowerType: FlowerType | "All";
  colorTone: ColorTone | "All";
  priceRange: [number, number];
  sortBy: "recommended" | "best-selling" | "newest" | "price-asc" | "price-desc";
}

export interface OrderFormState {
  // Step 1: Customer Information
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;

  // Step 2: Delivery & Gift Info
  deliveryDate: string;
  preferredTime: "morning" | "afternoon" | "evening";
  deliveryNotes: string;
  isGift: boolean;
  recipientName: string;
  recipientPhone: string;
  greetingMessage: string;

  // Step 3: Payment
  paymentMethod: "bank_transfer" | "qris" | "ewallet";
  selectedBank?: "bca" | "mandiri" | "bni";
  selectedEwallet?: "gopay" | "ovo" | "dana";
}

export interface CustomBouquetConfig {
  flowerType: FlowerType;
  colorTone: ColorTone;
  size: "Small" | "Medium" | "Large";
  ribbonColor: "Soft Pink" | "Cream Silk" | "Sage Green" | "Champagne" | "Burgundy";
  wrappingStyle: "Korean Matte Paper" | "Textured Linen" | "Minimalist Kraft" | "Luxury Gloss";
  hasCard: boolean;
  recipientName: string;
  message: string;
  specialRequest: string;
}
