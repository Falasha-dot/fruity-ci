import { useState, type FormEvent } from "react";
import { CheckCircle2, Clock3, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { BUSINESS, whatsappUrl } from "@/config/business";
import { Button, ButtonLink } from "@/components/ui/button";

type Errors = Partial<Record<"name" | "phone" | "email" | "message", string>>;

export function Contact() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const next: Errors = {};
    const name = String(form.get("name") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    if (!name) next.name = "Veuillez indiquer votre nom.";
    if (!phone) next.phone = "Veuillez indiquer votre téléphone.";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Veuillez indiquer un email valide.";
    if (!message) next.message = "Veuillez écrire votre message.";
    setErrors(next);
    if (Object.keys(next).length === 0) { setSent(true); event.currentTarget.reset(); }
  }

  const fieldClass = "mt-2 min-h-12 w-full rounded-md border border-input bg-background px-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/25";
  return (
    <section id="contact" className="section-space bg-secondary">
      <div className="page-shell">
        <div className="mx-auto max-w-2xl text-center"><p className="text-sm font-extrabold uppercase text-highlight-strong">Restons en contact</p><h2 className="mt-3 text-balance text-4xl text-primary sm:text-5xl">Parlons de votre commande</h2><p className="mt-4 leading-7 text-muted-foreground">Écrivez-nous directement ou laissez une demande. Les coordonnées affichées sont temporaires jusqu’à leur remplacement.</p></div>
        <div className="mt-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-4">
            {[{ icon: MapPin, label: "Adresse", value: BUSINESS.address }, { icon: Phone, label: "Téléphone", value: BUSINESS.phone }, { icon: Mail, label: "Email", value: BUSINESS.email }, { icon: Clock3, label: "Horaires", value: BUSINESS.openingHours }].map(({ icon: Icon, label, value }) => <div key={label} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-lg border border-border bg-card p-5 shadow-soft"><div className="grid size-11 place-items-center rounded-full bg-accent text-primary"><Icon className="size-5" /></div><div className="min-w-0"><p className="text-xs font-bold uppercase text-muted-foreground">{label}</p><p className="mt-1 break-words font-bold text-foreground">{value}</p></div></div>)}
            <ButtonLink href={whatsappUrl("Bonjour, je souhaite vous parler de ma commande de fruits.")} target="_blank" rel="noreferrer" variant="primary" className="w-full"><MessageCircle className="size-5" />Commander sur WhatsApp</ButtonLink>
          </div>
          <form onSubmit={submit} noValidate className="rounded-lg border border-border bg-card p-5 shadow-soft sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Nom" name="name" required error={errors.name} className={fieldClass} />
              <Field label="Téléphone" name="phone" type="tel" required error={errors.phone} className={fieldClass} />
              <Field label="Email" name="email" type="email" error={errors.email} className={fieldClass} />
              <Field label="Sujet" name="subject" className={fieldClass} />
            </div>
            <label className="mt-5 block text-sm font-bold" htmlFor="message">Message <span className="text-highlight-strong">*</span><textarea id="message" name="message" rows={5} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} className={`${fieldClass} resize-y py-3`} /></label>
            {errors.message && <p id="message-error" className="mt-1 text-sm font-semibold text-highlight-strong">{errors.message}</p>}
            <Button type="submit" className="mt-6 w-full sm:w-auto"><Send className="size-4" />Envoyer ma demande</Button>
            <p className="mt-4 text-xs leading-5 text-muted-foreground">Version de démonstration&nbsp;: aucune donnée n’est envoyée ni enregistrée.</p>
            {sent && <div role="status" className="mt-5 flex items-start gap-3 rounded-md bg-secondary p-4 text-sm font-semibold text-primary"><CheckCircle2 className="mt-0.5 size-5 shrink-0" />Merci, votre demande de démonstration a bien été validée.</div>}
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required, error, className }: { label: string; name: string; type?: string; required?: boolean; error?: string | undefined; className: string }) {
  const errorId = `${name}-error`;
  return <label className="block text-sm font-bold" htmlFor={name}>{label} {required && <span className="text-highlight-strong">*</span>}<input id={name} name={name} type={type} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} className={className} />{error && <span id={errorId} className="mt-1 block text-sm font-semibold text-highlight-strong">{error}</span>}</label>;
}
