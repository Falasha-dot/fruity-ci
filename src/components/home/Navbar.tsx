import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { BUSINESS, NAV_ITEMS, whatsappUrl } from "@/config/business";
import { Button, ButtonLink } from "@/components/ui/button";

const generalMessage = "Bonjour, je souhaite commander des fruits. Pouvez-vous me renseigner sur les disponibilités et les prix ?";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-border/70 bg-background/95 shadow-soft backdrop-blur-xl" : "bg-background/75 backdrop-blur-md"}`}>
      <div className="page-shell grid h-20 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 lg:flex lg:justify-between">
        <a href="#accueil" className="flex min-w-0 items-center gap-2.5 font-extrabold text-primary" aria-label={`${BUSINESS.name}, accueil`} onClick={() => setOpen(false)}>
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-xl" aria-hidden="true">{BUSINESS.logoEmoji}</span>
          <span className="truncate text-lg">{BUSINESS.name}</span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
          {NAV_ITEMS.map((item) => <a key={item.href} href={item.href} className="text-sm font-semibold text-foreground/80 transition-colors hover:text-primary">{item.label}</a>)}
        </nav>
        <div className="hidden lg:block">
          <ButtonLink href={whatsappUrl(generalMessage)} target="_blank" rel="noreferrer" variant="secondary" size="small"><MessageCircle className="size-4" />Commander</ButtonLink>
        </div>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </Button>
      </div>
      {open && (
        <div className="border-t border-border bg-background px-4 pb-6 pt-2 shadow-lifted lg:hidden">
          <nav className="mx-auto flex max-w-md flex-col" aria-label="Navigation mobile">
            {NAV_ITEMS.map((item) => <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-b border-border/60 py-4 text-base font-bold text-foreground">{item.label}</a>)}
            <ButtonLink href={whatsappUrl(generalMessage)} target="_blank" rel="noreferrer" variant="secondary" className="mt-5 w-full"><MessageCircle className="size-5" />Commander</ButtonLink>
          </nav>
        </div>
      )}
    </header>
  );
}
