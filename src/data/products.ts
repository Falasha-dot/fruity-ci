import mangoImage from "@/assets/images/fruits/mango.jpg";
import pineappleImage from "@/assets/images/fruits/pineapple.jpg";
import watermelonImage from "@/assets/images/fruits/watermelon.jpg";
import bananaImage from "@/assets/images/fruits/banana.jpg";
import tropicalImage from "@/assets/images/fruits/tropical-selection.jpg";
import citrusImage from "@/assets/images/fruits/citrus-selection.jpg";

export const PRODUCT_CATEGORIES = ["Tous", "Fruits tropicaux", "Fruits de saison", "Agrumes", "Autres"] as const;
export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export type Product = {
  id: string;
  name: string;
  orderName: string;
  description: string;
  image: string;
  imagePosition?: string;
  category: Exclude<ProductCategory, "Tous">;
  price: string;
  available: boolean;
};

export const PRODUCTS: Product[] = [
  { id: "mangue", name: "Mangue", orderName: "des mangues", description: "Mangues savoureuses et parfumées, sélectionnées avec soin.", image: mangoImage, category: "Fruits tropicaux", price: "Sur commande", available: true },
  { id: "ananas", name: "Ananas", orderName: "des ananas", description: "Un fruit tropical frais, parfumé et délicieusement sucré.", image: pineappleImage, category: "Fruits tropicaux", price: "Sur commande", available: true },
  { id: "pasteque", name: "Pastèque", orderName: "des pastèques", description: "Juteuse et rafraîchissante, idéale pour toute la famille.", image: watermelonImage, category: "Fruits de saison", price: "Sur commande", available: true },
  { id: "orange", name: "Orange", orderName: "des oranges", description: "Fraîche et savoureuse, parfaite pour vos jus et pauses gourmandes.", image: citrusImage, imagePosition: "left", category: "Agrumes", price: "Sur commande", available: true },
  { id: "banane", name: "Banane", orderName: "des bananes", description: "Douce, nourrissante et pratique pour toutes vos envies.", image: bananaImage, category: "Fruits tropicaux", price: "Sur commande", available: true },
  { id: "papaye", name: "Papaye", orderName: "des papayes", description: "Une chair généreuse et fondante aux belles notes tropicales.", image: tropicalImage, imagePosition: "right", category: "Fruits tropicaux", price: "Sur commande", available: true },
  { id: "avocat", name: "Avocat", orderName: "des avocats", description: "Crémeux et polyvalent, choisi avec attention selon sa maturité.", image: citrusImage, imagePosition: "right", category: "Autres", price: "Sur commande", available: true },
  { id: "citron", name: "Citron", orderName: "des citrons", description: "Vif et parfumé, un essentiel frais pour la cuisine et les boissons.", image: citrusImage, imagePosition: "center", category: "Agrumes", price: "Sur commande", available: true },
];
