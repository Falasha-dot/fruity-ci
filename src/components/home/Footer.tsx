import { Facebook, Instagram, MessageCircle, Music2 } from "lucide-react";
import { BUSINESS, NAV_ITEMS, whatsappUrl } from "@/config/business";

const socials = [
  { label: "Facebook", href: BUSINESS.facebookUrl, icon: Facebook },
  { label: "Instagram", href: BUSINESS.instagramUrl, icon: Instagram },
  { label: "TikTok", href: BUSINESS.tiktokUrl, icon: Music2 },
  { label: "WhatsApp", href: whatsappUrl("Bonjour Fruity CI, je souhaite obtenir des informations."), icon: MessageCircle },
];

export function Footer() {
  return (
    <footer className="bg-primary-strong text-primary-foreground">
      <div className="page-shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <a href="#accueil" className="inline-flex items-center gap-3 text-xl font-extrabold"><span className="grid size-10 place-items-center rounded-full bg-highlight text-xl" aria-hidden="true">{BUSINESS.logoEmoji}</span>{BUSINESS.name}</a>
          <p className="mt-4 max-w-xs text-sm leading-6 text-primary-foreground/70">Des fruits frais sélectionnés avec attention et un service simple, proche et chaleureux.</p>
        </div>
        <div><h2 className="font-sans text-sm font-extrabold uppercase text-highlight">Navigation</h2><nav className="mt-4 flex flex-col gap-3" aria-label="Navigation du pied de page">{NAV_ITEMS.map((item) => <a key={item.href} href={item.href} className="text-sm text-primary-foreground/75 transition-colors hover:text-highlight">{item.label}</a>)}</nav></div>
        <div><h2 className="font-sans text-sm font-extrabold uppercase text-highlight">Contact</h2><address className="mt-4 space-y-3 text-sm not-italic text-primary-foreground/75"><p>{BUSINESS.phone}</p><p className="break-all">{BUSINESS.email}</p><p>{BUSINESS.address}</p><p>{BUSINESS.openingHours}</p></address></div>
        <div><h2 className="font-sans text-sm font-extrabold uppercase text-highlight">Nous suivre</h2><div className="mt-4 flex flex-wrap gap-2">{socials.map(({ label, href, icon: Icon }) => <a key={label} href={href} target={href === "#" ? undefined : "_blank"} rel={href === "#" ? undefined : "noreferrer"} aria-label={label} className="grid size-11 place-items-center rounded-full border border-primary-foreground/20 text-primary-foreground transition-colors hover:border-highlight hover:text-highlight"><Icon className="size-5" /></a>)}</div><p className="mt-4 text-xs text-primary-foreground/55">Liens sociaux temporaires à remplacer.</p></div>
      </div>
      <div className="border-t border-primary-foreground/15"><div className="page-shell flex flex-col gap-3 py-5 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between"><p>© 2026 {BUSINESS.name}. Tous droits réservés.</p><p>Politique de confidentialité · Mentions légales</p></div></div>
    </footer>
  );
}
