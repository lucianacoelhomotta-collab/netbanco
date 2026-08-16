import { Star } from "lucide-react";

const items = [
  {
    n: "Maria S., 42 anos",
    t: "Comecei os treinos de 10 min em casa e mudei 2 receitas no meu jantar. Em poucas semanas minha disposição é outra!",
  },
  {
    n: "Carlos A., 38 anos",
    t: "As receitas são deliciosas e super fáceis. Não sinto mais aquela preguiça pesada depois do almoço.",
  },
  {
    n: "Renata L., 45 anos",
    t: "Achei que não teria tempo, mas 15 minutos por dia já mudaram minha energia e meu humor.",
  },
];

export function Testimonials() {
  return (
    <section className="px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-semibold sm:text-4xl md:text-5xl">Quem já começou</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {items.map((i) => (
            <figure key={i.n} className="rounded-3xl border border-border bg-card p-7 shadow-soft">
              <div className="mb-3 flex gap-1">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <blockquote className="text-foreground/90">“{i.t}”</blockquote>
              <figcaption className="mt-4 text-sm font-medium text-muted-foreground">{i.n}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}