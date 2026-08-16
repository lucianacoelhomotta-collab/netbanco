import { Leaf, Timer } from "lucide-react";
import { useEffect, useState } from "react";
import { DownloadButton } from "./DownloadButton";

const links = [
  { href: "#conteudo", label: "O que você aprende" },
  { href: "#para-quem", label: "Para quem é" },
];

const TOTAL = 5 * 60;

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

function Countdown() {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const end = Date.now() + TOTAL * 1000;
    const tick = () => setLeft(Math.max(0, Math.round((end - Date.now()) / 1000)));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (left === null) return null;

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-accent/12 px-2 py-0.5 text-[10px] font-semibold text-accent">
      <Timer className="h-3 w-3" />
      <span>Grátis por</span>
      <span className="tabular-nums">
        {pad(Math.floor(left / 60))}:{pad(left % 60)}
      </span>
    </span>
  );
}

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <a href="#topo" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-leaf-gradient shadow-soft">
            <Leaf className="h-5 w-5 text-primary-foreground" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-lg font-semibold tracking-tight">Vita<span className="text-primary">Fit</span></span>
            <Countdown />
          </span>
        </a>
        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-foreground">
              {l.label}
            </a>
          ))}
        </nav>
        <DownloadButton className="cta-attention rounded-full bg-coral-gradient px-4 py-2.5 text-xs font-semibold text-accent-foreground shadow-soft transition-transform hover:scale-105 sm:text-sm">
          Baixar grátis
        </DownloadButton>
      </div>
    </header>
  );
}