import { Salad, Dumbbell, BatteryCharging, HeartPulse } from "lucide-react";

const cards = [
  {
    icon: Salad,
    title: "Receitas de alta saciedade & sabor",
    text: "Pratos e lanches práticos com ingredientes baratos e fáceis de achar. Ideais para tirar a vontade de doces e manter o corpo nutrido.",
  },
  {
    icon: Dumbbell,
    title: "Exercícios simples para fazer em casa",
    text: "Treinos leves e adaptáveis de 10 a 15 minutos sem necessidade de aparelhos. Ideais para destravar o metabolismo e fortalecer o corpo.",
  },
  {
    icon: BatteryCharging,
    title: "Disposição e fim do cansaço",
    text: "Aprenda o segredo da combinação dos alimentos para acabar com o cansaço à tarde e ter energia total o dia inteiro.",
  },
  {
    icon: HeartPulse,
    title: "Foco em longevidade saudável",
    text: "Hábitos simples e comprovados para cuidar das suas articulações, coração e mente, garantindo mais anos de vida com autonomia.",
  },
];

export function Learn() {
  return (
    <section id="conteudo" className="px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-3xl font-semibold sm:text-4xl md:text-5xl">
          O que você vai aprender e aplicar hoje
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {cards.map((c) => (
            <article
              key={c.title}
              className="rounded-3xl border border-border bg-card p-6 shadow-soft"
            >
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-leaf-gradient shadow-soft">
                <c.icon className="h-6 w-6 text-primary-foreground" />
              </span>
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}