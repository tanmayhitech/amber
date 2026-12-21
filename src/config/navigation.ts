/**
 * SINGLE SOURCE OF TRUTH — Navigation Links (Desktop, Mobile, Footer & Admin).
 * Real URL paths ONLY — never hash links (#shop) across separate routes.
 */

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface AdminNavItem extends NavItem {
  readonly minRole: 'owner' | 'ops' | 'catalog';
}

export const STORE_NAV: readonly NavItem[] = [
  { label: 'Finishes', href: '/collections/all' },
  { label: 'Shop', href: '/collections/all?view=products' },
  { label: 'Why Choose Us', href: '/about' },
  { label: 'How It Works', href: '/help#how-it-works' },
] as const;

export const FOOTER_COLUMNS: readonly {
  readonly heading: string;
  readonly links: readonly NavItem[];
}[] = [
  {
    heading: 'Products',
    links: [
      { label: 'PVD Glossy', href: '/collections/pvd-glossy' },
      { label: 'PVD Matte', href: '/collections/pvd-matte' },
      { label: 'Metallic Twin Packs', href: '/collections/metallic-twin' },
      { label: 'Antique Finishes', href: '/collections/antique-finishes' },
      { label: 'Clear Coat & Kits', href: '/collections/clear-coat-and-kits' },
      { label: 'Glossic™ Surface Care', href: '/collections/glossic-care' },
    ],
  },
  {
    heading: 'Policies & Trade',
    links: [
      { label: 'Shipping & Dispatch', href: '/help#shipping' },
      { label: 'Replacement Policy', href: '/help#returns' },
      { label: 'Track Order', href: '/track-order' },
      { label: 'Bulk & GST Orders', href: '/contact#bulk' },
      { label: 'Application Guide', href: '/help#how-it-works' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Gatimaan', href: '/about' },
      { label: 'Contact Kanpur Plant', href: '/contact' },
      { label: 'Privacy Policy', href: '/help#privacy' },
      { label: 'Terms of Service', href: '/help#terms' },
    ],
  },
] as const;

export const ADMIN_NAV: readonly AdminNavItem[] = [
  { label: 'Overview', href: '/admin/overview', minRole: 'catalog' },
  { label: 'Orders', href: '/admin/orders', minRole: 'ops' },
  { label: 'Products', href: '/admin/products', minRole: 'catalog' },
  { label: 'Coupons', href: '/admin/coupons', minRole: 'ops' },
  { label: 'Media', href: '/admin/media', minRole: 'catalog' },
  { label: 'Inquiries', href: '/admin/inquiries', minRole: 'ops' },
  { label: 'Analytics', href: '/admin/analytics', minRole: 'ops' },
  { label: 'Ledger', href: '/admin/ledger', minRole: 'owner' },
  { label: 'Health', href: '/admin/health', minRole: 'owner' },
] as const;
