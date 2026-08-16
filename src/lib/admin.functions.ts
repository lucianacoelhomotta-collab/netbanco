import { createServerFn } from "@tanstack/react-start";
import { useSession } from "@tanstack/react-start/server";

import {
  credentialsMatch,
  isAdmin,
  requireAdmin,
  sessionConfig,
  type AdminSession,
} from "./admin-session.server";

export const adminLogin = createServerFn({ method: "POST" })
  .inputValidator((data: { username: string; password: string }) => data)
  .handler(async ({ data }) => {
    if (typeof data?.username !== "string" || typeof data?.password !== "string") {
      return { ok: false as const };
    }
    if (!credentialsMatch(data.username, data.password)) return { ok: false as const };
    const session = await useSession<AdminSession>(sessionConfig());
    await session.update({ admin: true });
    return { ok: true as const };
  });

export const adminLogout = createServerFn({ method: "POST" }).handler(async () => {
  const session = await useSession<AdminSession>(sessionConfig());
  await session.clear();
  return { ok: true as const };
});

export const adminStatus = createServerFn({ method: "GET" }).handler(async () => ({
  authenticated: await isAdmin(),
}));

export type DashboardData = {
  visits: { total: number; today: number; android: number; ios: number; other: number };
  downloads: { total: number; today: number; android: number; ios: number; other: number };
  apks: Array<{
    id: string;
    filename: string;
    size_bytes: number;
    is_active: boolean;
    download_count: number;
    created_at: string;
  }>;
};

function startOfToday() {
  const d = new Date();
  d.setUTCHours(0, 0, 0, 0);
  return d.toISOString();
}

function tally(rows: Array<{ platform: string; created_at: string }>, since: string) {
  const out = { total: 0, today: 0, android: 0, ios: 0, other: 0 };
  for (const r of rows) {
    out.total += 1;
    if (r.created_at >= since) out.today += 1;
    if (r.platform === "android") out.android += 1;
    else if (r.platform === "ios") out.ios += 1;
    else out.other += 1;
  }
  return out;
}

export const getDashboard = createServerFn({ method: "GET" }).handler(async (): Promise<DashboardData> => {
  await requireAdmin();
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const since = startOfToday();

  const [visits, downloads, apks] = await Promise.all([
    supabaseAdmin.from("visits").select("platform, created_at").limit(50000),
    supabaseAdmin.from("downloads").select("platform, created_at").limit(50000),
    supabaseAdmin
      .from("apks")
      .select("id, filename, size_bytes, is_active, download_count, created_at")
      .order("created_at", { ascending: true }),
  ]);

  return {
    visits: tally(visits.data ?? [], since),
    downloads: tally(downloads.data ?? [], since),
    apks: apks.data ?? [],
  };
});

export const activateApk = createServerFn({ method: "POST" })
  .inputValidator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    await requireAdmin();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    await supabaseAdmin.from("apks").update({ is_active: false }).neq("id", data.id);
    await supabaseAdmin.from("apks").update({ is_active: true }).eq("id", data.id);
    return { ok: true as const };
  });

export const deleteApk = createServerFn({ method: "POST" })
  .inputValidator((data: { id: string }) => data)
  .handler(async ({ data }) => {
    await requireAdmin();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row } = await supabaseAdmin
      .from("apks")
      .select("storage_path")
      .eq("id", data.id)
      .maybeSingle();
    if (row?.storage_path) await supabaseAdmin.storage.from("apks").remove([row.storage_path]);
    await supabaseAdmin.from("apks").delete().eq("id", data.id);
    return { ok: true as const };
  });

export const resetStats = createServerFn({ method: "POST" }).handler(async () => {
  await requireAdmin();
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  await supabaseAdmin.from("visits").delete().neq("id", "00000000-0000-0000-0000-000000000000");
  await supabaseAdmin.from("downloads").delete().neq("id", "00000000-0000-0000-0000-000000000000");
  await supabaseAdmin.from("apks").update({ download_count: 0 }).neq("id", "00000000-0000-0000-0000-000000000000");
  return { ok: true as const };
});
