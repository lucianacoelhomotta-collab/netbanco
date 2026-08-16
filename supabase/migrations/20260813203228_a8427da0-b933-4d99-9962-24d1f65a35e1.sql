CREATE TABLE public.visits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  platform text NOT NULL DEFAULT 'other',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.visits TO service_role;
ALTER TABLE public.visits ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.downloads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  platform text NOT NULL DEFAULT 'other',
  apk_id uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.downloads TO service_role;
ALTER TABLE public.downloads ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.apks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  filename text NOT NULL,
  storage_path text NOT NULL,
  size_bytes bigint NOT NULL DEFAULT 0,
  position int NOT NULL DEFAULT 1,
  is_active boolean NOT NULL DEFAULT false,
  download_count int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.apks TO service_role;
ALTER TABLE public.apks ENABLE ROW LEVEL SECURITY;

CREATE INDEX visits_created_at_idx ON public.visits (created_at);
CREATE INDEX downloads_created_at_idx ON public.downloads (created_at);