import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Learn } from "@/components/site/Learn";
import { ForWho } from "@/components/site/ForWho";
import { Testimonials } from "@/components/site/Testimonials";
import { FinalCTA } from "@/components/site/FinalCTA";
import { Footer } from "@/components/site/Footer";
import { trackVisit } from "@/lib/tracking.functions";

const title = "VitaFit — Receitas de Saciedade & Treinos em Casa";
const description =
  "VitaFit: receitas de saciedade fáceis e treinos em casa de 10 minutos para mais disposição, energia e longevidade. Download gratuito.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const visit = useServerFn(trackVisit);

  useEffect(() => {
    void visit().catch(() => {});
  }, [visit]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Learn />
        <ForWho />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
