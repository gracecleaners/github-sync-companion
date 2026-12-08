CREATE TABLE public.inquiry_rate_limits (
  bucket text PRIMARY KEY,
  window_started_at timestamptz NOT NULL DEFAULT now(),
  attempt_count integer NOT NULL DEFAULT 0
);

GRANT ALL ON public.inquiry_rate_limits TO service_role;

ALTER TABLE public.inquiry_rate_limits ENABLE ROW LEVEL SECURITY;

CREATE FUNCTION public.consume_inquiry_rate_limit(_bucket text, _limit integer, _window_seconds integer)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  current_count integer;
BEGIN
  IF _limit < 1 OR _window_seconds < 60 THEN
    RAISE EXCEPTION 'Invalid rate limit settings';
  END IF;

  INSERT INTO public.inquiry_rate_limits (bucket, window_started_at, attempt_count)
  VALUES (_bucket, now(), 1)
  ON CONFLICT (bucket) DO UPDATE SET
    window_started_at = CASE
      WHEN public.inquiry_rate_limits.window_started_at <= now() - make_interval(secs => _window_seconds)
        THEN now()
      ELSE public.inquiry_rate_limits.window_started_at
    END,
    attempt_count = CASE
      WHEN public.inquiry_rate_limits.window_started_at <= now() - make_interval(secs => _window_seconds)
        THEN 1
      ELSE public.inquiry_rate_limits.attempt_count + 1
    END
  RETURNING attempt_count INTO current_count;

  RETURN current_count <= _limit;
END;
$$;

REVOKE ALL ON FUNCTION public.consume_inquiry_rate_limit(text, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_inquiry_rate_limit(text, integer, integer) TO service_role;