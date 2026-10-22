import { ArrowDown, BadgeCheck, MessageCircle, Sparkles } from "lucide-react";
import heroImage from "@/assets/images/fruits/hero-fruits.jpg";
import { BUSINESS, whatsappUrl } from "@/config/business";
import { ButtonLink } from "@/components/ui/button";

const generalMessage = "Bonjour, je souhaite commander des fruits. Pouvez-vous me renseigner sur les disponibilités et les prix ?";

export function Hero() {
  return (
    <section id="accueil" className="relative min-h-[min(900px,100svh)] overflow-hidden bg-secondary pt-20">
      <img src={heroImage} alt="Assortiment lumineux de mangues, ananas, pastèque, oranges, bananes, papaye, avocat et citrons" width={1600} height={1050} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[68%_center]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--background)_0%,color-mix(in_oklab,var(--background)_94%,transparent)_36%,color-mix(in_oklab,var(--background)_38%,transparent)_68%,transparent_100%)]" />
      <div className="page-shell relative flex min-h-[calc(min(900px,100svh)-5rem)] items-center py-16">
        <div className="max-w-2xl reveal">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-background/80 px-4 py-2 text-xs font-extrabold uppercase text-primary shadow-soft backdrop-blur">
            <Sparkles className="size-4 text-highlight" /> Fraîcheur sélectionnée avec soin
          </div>
          <h1 className="text-balance text-5xl leading-[1.02] text-primary sm:text-6xl lg:text-7xl">Des fruits frais,<br /><span className="text-highlight-strong">directement chez vous.</span></h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-foreground/80 sm:text-lg">Découvrez une sélection de fruits savoureux, soigneusement choisis pour votre famille, vos événements et votre entreprise.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#fruits" variant="primary">Découvrir nos fruits <ArrowDown className="size-4" /></ButtonLink>
            <ButtonLink href={whatsappUrl(generalMessage)} target="_blank" rel="noreferrer" variant="outline"><MessageCircle className="size-5" />Commander sur WhatsApp</ButtonLink>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-primary-strong">
            <span className="flex items-center gap-2"><BadgeCheck className="size-5 text-highlight-strong" />Sélection attentive</span>
            <span className="flex items-center gap-2"><BadgeCheck className="size-5 text-highlight-strong" />Service chaleureux</span>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 right-6 hidden rounded-lg border border-background/60 bg-background/90 px-4 py-3 shadow-lifted backdrop-blur-md md:block lg:right-12 float-soft">
        <p className="text-xs font-bold uppercase text-muted-foreground">Depuis {BUSINESS.city}</p>
        <p className="mt-1 font-display text-lg text-primary">Du soleil à votre table</p>
      </div>
    </section>
  );
}
