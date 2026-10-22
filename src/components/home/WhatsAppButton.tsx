import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/config/business";

export function WhatsAppButton() {
  return <a href={whatsappUrl("Bonjour, je souhaite commander des fruits. Pouvez-vous me renseigner sur les disponibilités et les prix ?")} target="_blank" rel="noreferrer" aria-label="Commander sur WhatsApp" title="Commander sur WhatsApp" className="pulse-soft fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-success text-success-foreground shadow-lifted transition-transform hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"><MessageCircle className="size-7" /></a>;
}
