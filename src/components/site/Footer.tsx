export function Footer() {
  return (
    <footer className="border-t border-border px-5 py-10">
      <div className="mx-auto max-w-6xl space-y-3 text-center text-sm text-muted-foreground">
        <p className="font-semibold text-foreground">VitaFit</p>
        <p className="mx-auto max-w-2xl text-xs">
          Este material tem caráter informativo de promoção à saúde e hábitos saudáveis. Não
          substitui o acompanhamento médico, nutricional ou de um profissional de educação física.
        </p>
        <p className="text-xs">© {new Date().getFullYear()} VitaFit. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}