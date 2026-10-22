import { useMemo, useState } from "react";
import { Check, MessageCircle, X } from "lucide-react";
import { PRODUCT_CATEGORIES, PRODUCTS, type ProductCategory, type Product } from "@/data/products";
import { whatsappUrl } from "@/config/business";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function ProductCard({ product }: { product: Product }) {
  const message = `Bonjour, je souhaite commander ${product.orderName}. Pouvez-vous me communiquer le prix et la disponibilité ?`;
  return (
    <article className="group overflow-hidden rounded-lg border border-border/80 bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lifted">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img src={product.image} alt={`${product.name} frais proposé par Fruity CI`} width={912} height={912} loading="lazy" className={cn("h-full w-full object-cover transition-transform duration-700 group-hover:scale-105", product.imagePosition === "left" && "object-left", product.imagePosition === "right" && "object-right")} />
        <span className={cn("absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold shadow-soft", product.available ? "bg-background/95 text-primary" : "bg-foreground/90 text-background")}>{product.available ? <Check className="size-3.5" /> : <X className="size-3.5" />}{product.available ? "Disponible" : "Indisponible"}</span>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-2xl text-primary">{product.name}</h3>
          <span className="shrink-0 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">{product.price}</span>
        </div>
        <p className="mt-3 min-h-14 text-sm leading-6 text-muted-foreground">{product.description}</p>
        <ButtonLink href={whatsappUrl(message)} target="_blank" rel="noreferrer" variant="primary" size="small" className="mt-5 w-full" aria-label={`Commander ${product.name} sur WhatsApp`}><MessageCircle className="size-4" />Commander</ButtonLink>
      </div>
    </article>
  );
}

export function ProductGrid() {
  const [category, setCategory] = useState<ProductCategory>("Tous");
  const products = useMemo(() => category === "Tous" ? PRODUCTS : PRODUCTS.filter((product) => product.category === category), [category]);
  return (
    <section id="fruits" className="section-space bg-background">
      <div className="page-shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-extrabold uppercase text-highlight-strong">Le meilleur de la nature</p>
          <h2 className="mt-3 text-balance text-4xl text-primary sm:text-5xl">Découvrez nos fruits</h2>
          <p className="mt-4 leading-7 text-muted-foreground">Une sélection colorée et gourmande. Les prix et disponibilités sont confirmés au moment de la commande.</p>
        </div>
        <div className="mt-8 flex gap-2 overflow-x-auto pb-3 sm:flex-wrap sm:justify-center" role="group" aria-label="Filtrer les produits">
          {PRODUCT_CATEGORIES.map((item) => <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item} className={cn("min-h-11 shrink-0 rounded-full border px-4 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", category === item ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:border-primary/40")}>{item}</button>)}
        </div>
        <div key={category} className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 reveal">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
    </section>
  );
}
