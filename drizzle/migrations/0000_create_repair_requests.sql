CREATE TABLE public.repair_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  phone text NOT NULL,
  address text NOT NULL,
  service_id text NOT NULL,
  service_name text NOT NULL,
  problem text NOT NULL,
  preferred_time text NOT NULL,
  urgent boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'nueva',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX repair_requests_created_at_idx ON public.repair_requests (created_at DESC);
CREATE INDEX repair_requests_status_created_at_idx ON public.repair_requests (status, created_at DESC);

GRANT ALL ON public.repair_requests TO service_role;

ALTER TABLE public.repair_requests ENABLE ROW LEVEL SECURITY;