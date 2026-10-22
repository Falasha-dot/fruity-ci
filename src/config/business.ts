export const BUSINESS = {
  name: "Fruity CI",
  logoEmoji: "🍊",
  phone: "+225 05 03 57 35 99",
  whatsapp: "+225 07 89 18 60 22",
  email: "kouameulrich706@gmail.com",
  address: "Bouaké, Côte d'Ivoire",
  city: "Bouaké",
  openingHours: "09-18h",
  facebookUrl: "#",
  instagramUrl: "#",
  tiktokUrl: "#",
  googleMapsUrl: "https://maps.app.goo.gl/n1Wt3Fws491TUXxE6",
} as const;

export const NAV_ITEMS = [
  { label: "Accueil", href: "#accueil" },
  { label: "Nos fruits", href: "#fruits" },
  { label: "À propos", href: "#a-propos" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;

export const STATS = [
  { value: "100%", label: "Fraîcheur", note: "Notre priorité" },
  { value: "Simple", label: "Commande", note: "Via WhatsApp" },
  { value: "100%", label: "Engagement", note: "Notre promesse" },
  { value: "Local", label: "Service", note: "Proche de vous" },
] as const;

export function whatsappUrl(message: string) {
  const number = BUSINESS.whatsapp.replace(/\D/g, "");
  const base = number.length >= 8 ? `https://wa.me/${number}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}
