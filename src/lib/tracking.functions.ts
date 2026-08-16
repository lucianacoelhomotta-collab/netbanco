import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";

function detectPlatform() {
  const ua = (getRequestHeader("user-agent") ?? "").toLowerCase();
  if (ua.includes("android")) return "android";
  if (/iphone|ipad|ipod/.test(ua)) return "ios";
  return "other";
}

export const trackVisit = createServerFn({ method: "POST" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  await supabaseAdmin.from("visits").insert({ platform: detectPlatform() });
  return { ok: true as const };
});

const ROTATE_AFTER = 50;

export const startDownload = createServerFn({ method: "POST" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  const { data: apk } = await supabaseAdmin
    .from("apks")
    .select("id, storage_path, filename, download_count, position, created_at")
    .eq("is_active", true)
    .maybeSingle();

  await supabaseAdmin
    .from("downloads")
    .insert({ platform: detectPlatform(), apk_id: apk?.id ?? null });

  if (!apk) return { url: null as string | null };

  const newCount = (apk.download_count ?? 0) + 1;
  await supabaseAdmin
    .from("apks")
    .update({ download_count: newCount })
    .eq("id", apk.id);

  // A cada 50 downloads, passa o APK ativo para o próximo da fila (circular).
  if (newCount % ROTATE_AFTER === 0) {
    const { data: queue } = await supabaseAdmin
      .from("apks")
      .select("id")
      .order("position", { ascending: true })
      .order("created_at", { ascending: true });

    if (queue && queue.length > 1) {
      const idx = queue.findIndex((row) => row.id === apk.id);
      const next = queue[(idx + 1) % queue.length];
      if (next && next.id !== apk.id) {
        await supabaseAdmin.from("apks").update({ is_active: false }).eq("id", apk.id);
        await supabaseAdmin.from("apks").update({ is_active: true }).eq("id", next.id);
      }
    }
  }

  const { data: signed } = await supabaseAdmin.storage
    .from("apks")
    .createSignedUrl(apk.storage_path, 60 * 10, { download: apk.filename });

  return { url: signed?.signedUrl ?? null };
});