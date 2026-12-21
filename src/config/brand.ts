/**
 * SINGLE SOURCE OF TRUTH — Brand, Legal Entity & Contact Metadata.
 *
 * Verified facts are pre-filled from live site / client records.
 * Unconfirmed legal/tax/domain values MUST stay `null` until provided by client
 * — never invent fake GSTINs, handles, or sender emails.
 */

export interface BrandConfig {
  readonly name: string;
  readonly productLines: readonly string[];
  /** Confirm exact legal entity name with client (e.g., Proprietorship / Pvt Ltd / LLP). */
  readonly legalEntityName: string | null;
  readonly domain: string;
  readonly siteUrl: string;
  readonly supportEmail: string;
  /** Verified Resend custom-domain sender (MUST NOT be @gmail.com in production). */
  readonly transactionalSenderEmail: string | null;
  readonly phoneDisplay: string;
  readonly phoneE164: string;
  readonly whatsappDigits: string;
  readonly instagramHandle: string | null;
  readonly gstin: string | null;
  readonly address: {
    readonly line1: string;
    readonly line2: string;
    readonly city: string;
    readonly state: string;
    /** Standard Indian GST state code: 09 = Uttar Pradesh. Confirm against GST certificate. */
    readonly gstStateCode: '09';
    readonly pincode: string;
    readonly country: 'IN';
  };
  readonly dispatchWindowLabel: string;
}

export const BRAND_CONFIG: BrandConfig = {
  name: 'Gatimaan Industries',
  productLines: ['Steel Coat™', 'Glossic™'],
  legalEntityName: null, // TODO_CONFIRM: legal entity name for GST tax invoices
  domain: 'gatimaanindustries.com',
  siteUrl: 'https://gatimaanindustries.com',
  supportEmail: 'gatimaanindustries24@gmail.com',
  transactionalSenderEmail: null, // TODO_CONFIRM: e.g. orders@gatimaanindustries.com after DNS verification
  phoneDisplay: '+91 9795827127',
  phoneE164: '+919795827127',
  whatsappDigits: '919795827127',
  instagramHandle: null, // TODO_CONFIRM: Instagram handle if active
  gstin: null, // TODO_CONFIRM: 15-character GSTIN from client GST certificate
  address: {
    line1: 'Araji No-142B, Thakur Chauraha',
    line2: 'Jarauli Phase 1',
    city: 'Kanpur Nagar',
    state: 'Uttar Pradesh',
    gstStateCode: '09',
    pincode: '208021',
    country: 'IN',
  },
  dispatchWindowLabel: '48-Hr Dispatch',
} as const;
