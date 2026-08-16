import { CheckCircle2 } from "lucide-react";

const items = [
  "Para quem quer perder peso de forma natural sem passar fome.",
  "Para quem não tem tempo de ir à academia e prefere se exercitar em casa.",
  "Para quem sente falta de energia e disposição durante o dia.",
  "Para quem busca receitas rápidas para o dia a dia corrido.",
];

export function ForWho() {
  return (
    <section id="para-quem" className="bg-secondary/50 px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-3xl font-semibold sm:text-4xl md:text-5xl">
          Para quem é este guia?
        </h2>
        <ul className="mt-9 space-y-4">
          {items.map((i) => (
            <li
              key={i}
              className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 shadow-soft"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <span className="text-foreground/90">{i}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}