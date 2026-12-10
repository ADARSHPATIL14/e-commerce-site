BEGIN;

SELECT pg_advisory_xact_lock(hashtext('shop-co-inr-prices'));

CREATE TABLE IF NOT EXISTS public.schema_migrations (
  name text PRIMARY KEY
);

DO $$
BEGIN
  INSERT INTO public.schema_migrations (name) VALUES ('001-inr-prices')
    ON CONFLICT DO NOTHING;
  IF NOT FOUND THEN
    RETURN;
  END IF;

  LOCK TABLE public.products, public.orders, public.order_items IN SHARE ROW EXCLUSIVE MODE;

  UPDATE public.products SET price = price * 92, old_price = old_price * 92;
  UPDATE public.orders SET subtotal = subtotal * 92, discount = discount * 92,
    delivery = delivery * 92, total = total * 92;
  UPDATE public.order_items SET price = price * 92;
END;
$$;

COMMIT;
