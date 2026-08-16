import { Download, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-vitality.jpg";
import { DownloadButton } from "./DownloadButton";

export function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden bg-hero pt-24 pb-14 sm:pt-28 sm:pb-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-5 text-center lg:flex-row lg:text-left">
        <div className="lg:flex-1">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
              🌱 Guia prático e gratuito
            </span>
          </div>
          <h1 className="text-balance text-[2rem] font-semibold leading-[1.1] sm:text-5xl md:text-6xl">
            Vita<span className="text-primary">Fit</span>: receitas de saciedade e treinos em casa para mais <span className="text-primary">disposição</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground sm:text-lg lg:mx-0">
            Receitas de Saciedade &amp; Treinos em Casa para mais Disposição. Um passo a passo simples,
            com pratos que matam a fome de verdade e rotinas leves de 10 minutos.
          </p>

          <img
            src={heroImg}
            alt="Mulher sorrindo em casa segurando o celular com o guia VitaFit e um prato saudável"
            width={1024}
            height={1024}
            className="mx-auto mt-8 w-full max-w-md rounded-[2rem] border border-border/70 shadow-lift lg:hidden"
          />

          <DownloadButton className="cta-attention mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-leaf-gradient px-7 py-4 text-base font-semibold text-primary-foreground shadow-lift transition-transform hover:scale-[1.03] sm:w-auto">
            <Download className="h-5 w-5" /> Baixar guia gratuito agora
          </DownloadButton>
          <p className="mt-3 text-xs text-muted-foreground">
            ⚡ Acesso instantâneo • Sem custos • Abra direto no seu celular
          </p>
        </div>

        <div className="hidden lg:block lg:flex-1">
          <img
            src={heroImg}
            alt="Mulher sorrindo em casa segurando o celular com o guia de vitalidade e um prato saudável"
            width={1024}
            height={1024}
            className="rounded-[2rem] border border-border/70 shadow-lift"
          />
        </div>
      </div>
    </section>
  );
}