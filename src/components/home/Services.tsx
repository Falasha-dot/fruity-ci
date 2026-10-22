import { BriefcaseBusiness, Gift, MessageCircle, PartyPopper, Truck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { whatsappUrl } from "@/config/business";

const services = [
  { icon: Gift, title: "Paniers de fruits", text: "Création de paniers adaptés aux envies et aux besoins de chaque client." },
  { icon: PartyPopper, title: "Événements", text: "Fourniture de fruits pour cérémonies, réceptions et événements." },
  { icon: BriefcaseBusiness, title: "Entreprises", text: "Solutions pensées pour bureaux, restaurants et professionnels." },
  { icon: Truck, title: "Livraison", text: "Livraison organisée selon les zones couvertes par l’activité." },
];

export function Services() {
  return (
    <section id="services" className="section-space bg-card">
      <div className="page-shell">
        <div className="grid items-end gap-5 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="max-w-2xl">
            <p className="text-sm font-extrabold uppercase text-highlight-strong">Pour chaque occasion</p>
            <h2 className="mt-3 text-balance text-4xl text-primary sm:text-5xl">Nos services</h2>
            <p className="mt-4 leading-7 text-muted-foreground">Des solutions fruitées, du quotidien aux moments qui comptent.</p>
          </div>
          <ButtonLink href={whatsappUrl("Bonjour, je souhaite demander un devis pour vos services de fruits. Pouvez-vous me renseigner ?")} target="_blank" rel="noreferrer" variant="outline"><MessageCircle className="size-5" />Demander un devis</ButtonLink>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {services.map(({ icon: Icon, title, text }, index) => <article key={title} className="group grid grid-cols-[auto_minmax(0,1fr)] gap-5 rounded-lg border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lifted">
            <div className="grid size-12 place-items-center rounded-full bg-accent text-primary"><Icon className="size-6" /></div>
            <div className="min-w-0"><span className="text-xs font-bold text-highlight-strong">SERVICE 0{index + 1}</span><h3 className="mt-1 text-2xl text-primary">{title}</h3><p className="mt-2 leading-7 text-muted-foreground">{text}</p></div>
          </article>)}
        </div>
      </div>
    </section>
  );
}
