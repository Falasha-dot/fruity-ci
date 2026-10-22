import { CheckCircle2 } from "lucide-react";
import aboutImage from "@/assets/images/fruits/about-harvest.jpg";
import { STATS } from "@/config/business";

export function About() {
  return (
    <>
      <section id="a-propos" className="section-space bg-secondary">
        <div className="page-shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <img src={aboutImage} alt="Panier généreux de fruits tropicaux frais" width={1200} height={1200} loading="lazy" className="aspect-square w-full rounded-lg object-cover shadow-lifted" />
            <div className="absolute -bottom-5 right-4 max-w-52 rounded-lg bg-primary p-4 text-primary-foreground shadow-lifted sm:right-8">
              <p className="font-display text-xl">Bien choisir, bien servir.</p>
              <p className="mt-1 text-xs leading-5 text-primary-foreground/80">La promesse simple de Fruity CI.</p>
            </div>
          </div>
          <div className="pt-6 lg:pt-0">
            <p className="text-sm font-extrabold uppercase text-highlight-strong">Notre histoire commence avec le goût</p>
            <h2 className="mt-3 text-balance text-4xl text-primary sm:text-5xl">Le goût du fruit, la confiance en plus.</h2>
            <div className="mt-6 space-y-4 text-base leading-8 text-muted-foreground">
              <p>Notre objectif est de proposer des fruits de qualité avec un service simple, rapide et chaleureux.</p>
              <p>Nous sélectionnons nos produits avec attention afin de proposer à nos clients une expérience agréable et des fruits adaptés à leurs besoins.</p>
            </div>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {["Sélection attentive", "Échanges simples", "Besoins variés", "Accueil chaleureux"].map((item) => <span key={item} className="flex items-center gap-2 text-sm font-bold text-primary"><CheckCircle2 className="size-5 text-highlight-strong" />{item}</span>)}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-primary py-12 text-primary-foreground" aria-label="Les repères Fruity CI">
        <div className="page-shell grid grid-cols-2 gap-y-8 md:grid-cols-4">
          {STATS.map((stat) => <div key={stat.label} className="border-primary-foreground/20 px-3 text-center md:border-l first:border-l-0">
            <strong className="block font-display text-3xl text-highlight sm:text-4xl">{stat.value}</strong>
            <span className="mt-1 block font-bold">{stat.label}</span>
            <span className="mt-1 block text-xs text-primary-foreground/65">{stat.note}</span>
          </div>)}
        </div>
      </section>
    </>
  );
}
