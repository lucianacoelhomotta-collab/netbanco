import { createFileRoute } from "@tanstack/react-router";

import { isAdmin } from "@/lib/admin-session.server";

export const Route = createFileRoute("/api/admin/upload")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!(await isAdmin())) {
          return Response.json({ error: "Não autorizado" }, { status: 401 });
        }

        const form = await request.formData();
        const file = form.get("file");
        if (!(file instanceof File) || !file.name.toLowerCase().endsWith(".apk")) {
          return Response.json({ error: "Envie um arquivo .apk" }, { status: 400 });
        }
        if (file.size > 200 * 1024 * 1024) {
          return Response.json({ error: "Arquivo maior que 200 MB" }, { status: 400 });
        }

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

        const { count } = await supabaseAdmin
          .from("apks")
          .select("id", { count: "exact", head: true });
        if ((count ?? 0) >= 5) {
          return Response.json({ error: "Fila cheia (5/5). Apague um APK antes." }, { status: 400 });
        }

        const path = `${crypto.randomUUID()}.apk`;
        const upload = await supabaseAdmin.storage
          .from("apks")
          .upload(path, await file.arrayBuffer(), {
            contentType: "application/vnd.android.package-archive",
            upsert: false,
          });
        if (upload.error) {
          return Response.json({ error: upload.error.message }, { status: 500 });
        }

        const { error } = await supabaseAdmin.from("apks").insert({
          filename: file.name,
          storage_path: path,
          size_bytes: file.size,
          position: (count ?? 0) + 1,
          is_active: (count ?? 0) === 0,
        });
        if (error) return Response.json({ error: error.message }, { status: 500 });

        return Response.json({ ok: true });
      },
    },
  },
});