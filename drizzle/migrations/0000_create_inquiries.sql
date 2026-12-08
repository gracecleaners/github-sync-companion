CREATE TABLE public.inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind text NOT NULL DEFAULT 'general',
  full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 1 AND 120),
  organization text CHECK (char_length(organization) <= 160),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  phone text CHECK (char_length(phone) <= 40),
  service text CHECK (char_length(service) <= 160),
  preferred_date text CHECK (char_length(preferred_date) <= 60),
  message text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 4000),
  details jsonb NOT NULL DEFAULT '{}'::jsonb,
  consent boolean NOT NULL CHECK (consent = true),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.inquiries TO anon, authenticated;
GRANT ALL ON public.inquiries TO service_role;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit an inquiry" ON public.inquiries FOR INSERT TO anon, authenticated WITH CHECK (consent = true AND kind IN ('general','program','event','consultation'));