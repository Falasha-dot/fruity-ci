import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/home/Navbar";
import { Hero } from "@/components/home/Hero";
import { Benefits } from "@/components/home/Benefits";
import { ProductGrid } from "@/components/home/ProductGrid";
import { About } from "@/components/home/About";
import { Services } from "@/components/home/Services";
import { CTA } from "@/components/home/CTA";
import { Contact } from "@/components/home/Contact";
import { Footer } from "@/components/home/Footer";
import { WhatsAppButton } from "@/components/home/WhatsAppButton";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fruity CI | Vente de fruits frais en Côte d'Ivoire" },
      { name: "description", content: "Découvrez Fruity CI, votre partenaire pour la vente de fruits frais et savoureux en Côte d'Ivoire." },
      { property: "og:title", content: "Fruity CI | Vente de fruits frais en Côte d'Ivoire" },
      { property: "og:description", content: "Découvrez Fruity CI, votre partenaire pour la vente de fruits frais et savoureux en Côte d'Ivoire." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <ProductGrid />
        <About />
        <Services />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
