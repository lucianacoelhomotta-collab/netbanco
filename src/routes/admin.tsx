import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useCallback, useEffect, useRef, useState } from "react";
import { Download, Eye, LogOut, Trash2, TrendingUp, Upload, RotateCcw, Smartphone, Apple, HelpCircle } from "lucide-react";

import {
  activateApk,
  adminLogin,
  adminLogout,
  adminStatus,
  deleteApk,
  getDashboard,
  resetStats,
  type DashboardData,
} from "@/lib/admin.functions";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Painel Admin — VitaFit" },
      { name: "description", content: "Painel administrativo do VitaFit: métricas de visitas, downloads e gestão de APKs." },
      { property: "og:title", content: "Painel Admin — VitaFit" },
      { property: "og:description", content: "Painel administrativo do VitaFit: métricas de visitas, downloads e gestão de APKs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  ssr: false,
  component: AdminPage,
});

function formatSize(bytes: number) {
  if (!bytes) return "—";
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function AdminPage() {
  const checkStatus = useServerFn(adminStatus);
  const login = useServerFn(adminLogin);
  const logout = useServerFn(adminLogout);
  const load = useServerFn(getDashboard);
  const activate = useServerFn(activateApk);
  const remove = useServerFn(deleteApk);
  const reset = useServerFn(resetStats);

  const [authed, setAuthed] = useState<boolean | null>(null);
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const refresh = useCallback(async () => {
    try {
      setData(await load());
    } catch {
      setAuthed(false);
    }
  }, [load]);

  useEffect(() => {
    void (async () => {
      const { authenticated } = await checkStatus();
      setAuthed(authenticated);
      if (authenticated) await refresh();
    })();
  }, [checkStatus, refresh]);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const fd = new FormData(e.currentTarget);
    const res = await login({
      data: { username: String(fd.get("username") ?? ""), password: String(fd.get("password") ?? "") },
    });
    setBusy(false);
    if (!res.ok) return setError("Usuário ou senha inválidos.");
    setAuthed(true);
    await refresh();
  }

  async function handleUpload(file: File) {
    setBusy(true);
    setError("");
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const json = (await res.json().catch(() => ({}))) as { error?: string };
    setBusy(false);
    if (!res.ok) setError(json.error ?? "Falha no envio.");
    await refresh();
  }

  if (authed === null) {
    return <div className="flex min-h-screen items-center justify-center text-muted-foreground">Carregando…</div>;
  }

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center px-5">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm rounded-3xl border border-border bg-card p-7 shadow-lift"
        >
          <h1 className="text-2xl font-semibold">Administrador <span className="text-primary">VitaFit</span></h1>
          <p className="mt-1 text-sm text-muted-foreground">Acesse para ver métricas e enviar o APK.</p>
          <label className="mt-6 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">Usuário</label>
          <input
            name="username"
            autoComplete="username"
            className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
          <label className="mt-4 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">Senha</label>
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
          {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
          <button
            type="submit"
            disabled={busy}
            className="mt-6 w-full rounded-full bg-leaf-gradient px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft disabled:opacity-60"
          >
            {busy ? "Entrando…" : "Entrar"}
          </button>
        </form>
      </div>
    );
  }

  const v = data?.visits;
  const d = data?.downloads;

  return (
    <div className="min-h-screen px-4 py-6 sm:px-8">
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-semibold sm:text-2xl">
          ADMINISTRADOR <span className="text-primary">VITAFIT</span>
        </h1>
        <div className="flex gap-2">
          <button
            onClick={async () => {
              if (!confirm("Zerar todas as métricas?")) return;
              await reset();
              await refresh();
            }}
            className="inline-flex items-center gap-2 rounded-full border border-destructive/40 px-4 py-2 text-sm font-semibold text-destructive"
          >
            <RotateCcw className="h-4 w-4" /> Zerar
          </button>
          <button
            onClick={async () => {
              await logout();
              setAuthed(false);
            }}
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold"
          >
            <LogOut className="h-4 w-4" /> Sair
          </button>
        </div>
      </header>

      <div className="mx-auto mt-6 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Visitas" value={v?.total ?? 0} icon={<Eye className="h-5 w-5" />} />
        <StatCard label="Visitas hoje" value={v?.today ?? 0} icon={<TrendingUp className="h-5 w-5" />} />
        <StatCard label="Downloads" value={d?.total ?? 0} icon={<Download className="h-5 w-5" />} />
        <StatCard label="Downloads hoje" value={d?.today ?? 0} icon={<Download className="h-5 w-5" />} />
      </div>

      <div className="mx-auto mt-4 grid max-w-6xl gap-4 lg:grid-cols-3">
        <div className="space-y-4">
          <Breakdown title="Visitas" data={v} />
          <Breakdown title="Downloads" data={d} />
        </div>

        <div className="rounded-3xl border border-border bg-card p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Enviar APK</p>
          <button
            onClick={() => fileRef.current?.click()}
            disabled={busy}
            className="mt-4 flex w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border px-6 py-12 text-center disabled:opacity-60"
          >
            <Upload className="h-8 w-8 text-primary" />
            <span className="text-base font-semibold">{busy ? "Enviando…" : "Clique em enviar .apk"}</span>
            <span className="text-xs text-muted-foreground">Fila {data?.apks.length ?? 0}/5</span>
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".apk"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (f) void handleUpload(f);
            }}
          />
          {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
          <p className="mt-3 text-xs text-muted-foreground">
            A fila aceita até 5 APKs. O APK ativo é o que os visitantes baixam e, a cada 50 downloads, o
            próximo da fila assume automaticamente.
          </p>
        </div>

        <div className="rounded-3xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Fila de APKs</p>
            <span className="text-xs text-muted-foreground">{data?.apks.length ?? 0} na fila</span>
          </div>
          <div className="mt-4 space-y-3">
            {(data?.apks ?? []).map((apk, i) => (
              <div key={apk.id} className="rounded-2xl border border-border p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-semibold">
                    #{i + 1} {apk.filename}
                  </p>
                  {apk.is_active && (
                    <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-bold text-primary">ATIVO</span>
                  )}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {formatSize(apk.size_bytes)} · {apk.download_count} downloads
                </p>
                {apk.is_active && (
                  <p className="mt-1 text-xs font-semibold text-primary">
                    {50 - (apk.download_count % 50)} clique(s) até trocar para o próximo
                  </p>
                )}
                <div className="mt-2 flex justify-end gap-2">
                  {!apk.is_active && (
                    <button
                      onClick={async () => {
                        await activate({ data: { id: apk.id } });
                        await refresh();
                      }}
                      className="rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground"
                    >
                      Ativar
                    </button>
                  )}
                  <button
                    onClick={async () => {
                      if (!confirm(`Apagar ${apk.filename}?`)) return;
                      await remove({ data: { id: apk.id } });
                      await refresh();
                    }}
                    className="rounded-full border border-border p-1.5 text-destructive"
                    aria-label="Apagar APK"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
            {(data?.apks.length ?? 0) === 0 && (
              <p className="text-sm text-muted-foreground">Nenhum APK enviado ainda.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon }: { label: string; value: number; icon: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-border bg-card p-5">
      <div className="flex items-center justify-between text-muted-foreground">
        <span className="text-xs font-semibold uppercase tracking-wide">{label}</span>
        {icon}
      </div>
      <p className="mt-3 text-4xl font-semibold text-primary">{value}</p>
    </div>
  );
}

function Breakdown({ title, data }: { title: string; data: DashboardData["visits"] | undefined }) {
  const total = data?.total || 0;
  const pct = (n: number) => (total ? Math.round((n / total) * 100) : 0);
  const rows = [
    { label: "Android", value: data?.android ?? 0, icon: <Smartphone className="h-4 w-4" /> },
    { label: "iOS", value: data?.ios ?? 0, icon: <Apple className="h-4 w-4" /> },
    { label: "Outros", value: data?.other ?? 0, icon: <HelpCircle className="h-4 w-4" /> },
  ];
  return (
    <div className="rounded-3xl border border-border bg-card p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{title}</p>
      <div className="mt-3 space-y-2">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between border-b border-border/60 py-1.5 text-sm last:border-0">
            <span className="inline-flex items-center gap-2 text-muted-foreground">{r.icon} {r.label}</span>
            <span className="font-semibold">
              {r.value} <span className="text-muted-foreground">({pct(r.value)}%)</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}