import { Download, Smartphone } from "lucide-react";
import { DownloadButton } from "./DownloadButton";

export function FinalCTA() {
  return (
    <section id="baixar" className="px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl rounded-[2.5rem] border border-border bg-hero p-7 text-center shadow-lift sm:p-12">
        <h2 className="text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
          Comece sua transformação hoje mesmo
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          O guia é 100% gratuito e você pode salvar direto na tela inicial do seu celular.
        </p>
        <DownloadButton className="cta-attention mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-leaf-gradient px-7 py-5 text-base font-semibold leading-snug text-primary-foreground shadow-lift transition-transform hover:scale-[1.03]">
          <Download className="h-5 w-5 shrink-0" />
          Quero meu guia gratuito com receitas e exercícios
        </DownloadButton>
        <p className="mt-4 inline-flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Smartphone className="h-4 w-4 text-primary" /> Acesso instantâneo • Sem custos • Abra direto no seu celular
        </p>
      </div>
    </section>
  );
}