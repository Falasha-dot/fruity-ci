import { Heart, Leaf, Sparkles, Truck } from "lucide-react";

const benefits = [
  { icon: Sparkles, title: "Fruits frais", text: "Des fruits soigneusement sélectionnés pour leur fraîcheur." },
  { icon: Leaf, title: "Qualité", text: "Une attention particulière portée à chaque produit proposé." },
  { icon: Truck, title: "Service", text: "Un service pratique et adapté aux besoins de chaque client." },
  { icon: Heart, title: "Satisfaction", text: "Une expérience de commande simple, humaine et agréable." },
];

export function Benefits() {
  return (
    <section className="section-space bg-card" aria-labelledby="benefits-title">
      <div className="page-shell">
        <div className="max-w-2xl">
          <p className="text-sm font-extrabold uppercase text-highlight-strong">Nos engagements</p>
          <h2 id="benefits-title" className="mt-3 text-balance text-4xl text-primary sm:text-5xl">Pourquoi choisir Fruity CI&nbsp;?</h2>
        </div>
        <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, text }, index) => <article key={title} className="group bg-background p-6 transition-colors hover:bg-secondary">
            <div className="grid size-12 place-items-center rounded-full bg-accent text-primary transition-transform duration-300 group-hover:-translate-y-1"><Icon className="size-6" /></div>
            <span className="mt-6 block text-xs font-bold text-highlight-strong">0{index + 1}</span>
            <h3 className="mt-2 text-2xl text-primary">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{text}</p>
          </article>)}
        </div>
      </div>
    </section>
  );
}
