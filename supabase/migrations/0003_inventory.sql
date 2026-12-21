-- 0003_inventory.sql
-- Inventory state with non-negative / reserved <= on_hand invariants and append-only ledger.

CREATE TABLE public.inventory_items (
  variant_id uuid PRIMARY KEY REFERENCES public.product_variants (id) ON DELETE RESTRICT,
  quantity_on_hand integer NOT NULL DEFAULT 0 CHECK (quantity_on_hand >= 0),
  quantity_reserved integer NOT NULL DEFAULT 0 CHECK (quantity_reserved >= 0),
  low_stock_threshold integer NOT NULL DEFAULT 5 CHECK (low_stock_threshold >= 0),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT inventory_reserved_lte_on_hand CHECK (quantity_reserved <= quantity_on_hand)
);

CREATE TRIGGER trg_inventory_items_updated_at
  BEFORE UPDATE ON public.inventory_items
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.inventory_movements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  variant_id uuid NOT NULL REFERENCES public.product_variants (id) ON DELETE RESTRICT,
  movement_type text NOT NULL CHECK (
    movement_type IN (
      'restock',
      'reserve',
      'release',
      'sale_commit',
      'return_restock',
      'rto_restock',
      'adjustment'
    )
  ),
  on_hand_delta integer NOT NULL DEFAULT 0,
  reserved_delta integer NOT NULL DEFAULT 0,
  reason text NOT NULL,
  reference_type text,
  reference_id uuid,
  actor_id uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_inventory_movements_variant_created ON public.inventory_movements (variant_id, created_at DESC);
CREATE INDEX idx_inventory_movements_reference ON public.inventory_movements (reference_type, reference_id)
  WHERE reference_id IS NOT NULL;

CREATE TRIGGER trg_inventory_movements_append_only
  BEFORE UPDATE OR DELETE ON public.inventory_movements
  FOR EACH ROW EXECUTE FUNCTION public.prevent_mutation();
