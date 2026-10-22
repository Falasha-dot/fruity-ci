import { ArrowRight, MessageCircle } from "lucide-react";
import tropicalImage from "@/assets/images/fruits/tropical-selection.jpg";
import { ButtonLink } from "@/components/ui/button";
import { whatsappUrl } from "@/config/business";

export function CTA() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 text-primary-foreground">
      <img src={tropicalImage} alt="Sélection de fruits tropicaux frais" width={1200} height={900} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity" />
      <div className="absolute inset-0 bg-primary/80" />
      <div className="page-shell relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div><p className="text-sm font-extrabold uppercase text-highlight">Une envie de fraîcheur&nbsp;?</p><h2 className="mt-3 text-balance text-4xl sm:text-5xl">Envie de fruits frais&nbsp;?</h2><p className="mt-4 text-lg text-primary-foreground/80">Préparez votre commande dès aujourd’hui.</p></div>
        <ButtonLink href={whatsappUrl("Bonjour, je souhaite préparer une commande de fruits. Pouvez-vous me renseigner sur les disponibilités et les prix ?")} target="_blank" rel="noreferrer" variant="secondary" className="pulse-soft"><MessageCircle className="size-5" />Commander maintenant <ArrowRight className="size-4" /></ButtonLink>
      </div>
    </section>
  );
}
