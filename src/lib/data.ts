import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import collectionSunday from "@/assets/collection-sunday.jpg";
import collectionMidnight from "@/assets/collection-midnight.jpg";
import collectionUrban from "@/assets/collection-urban.jpg";
import collectionCozy from "@/assets/collection-cozy.jpg";
import collectionModern from "@/assets/collection-modern.jpg";
import collectionSoft from "@/assets/collection-soft.jpg";

export type Vibe = "Minimal" | "Cozy" | "Dark Academia" | "Luxury" | "Creative" | "Modern";
export const VIBES: Vibe[] = ["Minimal", "Cozy", "Dark Academia", "Luxury", "Creative", "Modern"];

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  vibe: Vibe;
  rating: number;
  badge?: string;
};

export const PRODUCTS: Product[] = [
  { id: "p1", name: "Curve Ceramic Vase", price: 84, image: product1, vibe: "Minimal", rating: 4.9, badge: "Best Seller" },
  { id: "p2", name: "Amber Glow Candle", price: 42, image: product2, vibe: "Cozy", rating: 4.8, badge: "New" },
  { id: "p3", name: "Rattan Halo Pendant", price: 168, image: product3, vibe: "Modern", rating: 4.9 },
  { id: "p4", name: "Editorial Art Volume", price: 96, image: product4, vibe: "Dark Academia", rating: 4.7 },
  { id: "p5", name: "Linen Throw — Sand", price: 128, image: collectionCozy, vibe: "Cozy", rating: 4.9 },
  { id: "p6", name: "Travertine Side Table", price: 420, image: collectionModern, vibe: "Luxury", rating: 5.0, badge: "Limited" },
  { id: "p7", name: "Soft Blush Pillow Set", price: 72, image: collectionSoft, vibe: "Creative", rating: 4.8 },
  { id: "p8", name: "Brass Studio Lamp", price: 215, image: collectionMidnight, vibe: "Dark Academia", rating: 4.9 },
];

export type Collection = {
  id: string;
  name: string;
  tagline: string;
  image: string;
  span: string; // tailwind grid span classes
};

export const COLLECTIONS: Collection[] = [
  { id: "c1", name: "Sunday Coffee Club", tagline: "Slow mornings", image: collectionSunday, span: "md:col-span-4 md:row-span-2" },
  { id: "c2", name: "Midnight Studio", tagline: "After hours", image: collectionMidnight, span: "md:col-span-4 md:row-span-3" },
  { id: "c3", name: "Urban Escape", tagline: "City retreat", image: collectionUrban, span: "md:col-span-4 md:row-span-2" },
  { id: "c4", name: "Cozy Corners", tagline: "Warm layers", image: collectionCozy, span: "md:col-span-4 md:row-span-3" },
  { id: "c5", name: "Modern Living", tagline: "Quiet luxury", image: collectionModern, span: "md:col-span-4 md:row-span-2" },
  { id: "c6", name: "Soft Aesthetic", tagline: "Dreamy hues", image: collectionSoft, span: "md:col-span-4 md:row-span-2" },
];
