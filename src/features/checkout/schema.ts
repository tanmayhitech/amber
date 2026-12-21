import { z } from 'zod';
import { COMMERCE_CONFIG } from '@/config/commerce';

const gstinRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

export const cartItemInputSchema = z.object({
  variantId: z.string().uuid(),
  quantity: z.number().int().min(COMMERCE_CONFIG.minCartQty).max(COMMERCE_CONFIG.maxCartQty),
});

export const shippingAddressSchema = z.object({
  line1: z.string().trim().min(3).max(160),
  line2: z.string().trim().max(160).optional(),
  city: z.string().trim().min(2).max(80),
  stateName: z.string().trim().min(2).max(80),
  stateCode: z.string().regex(/^[0-9]{2}$/, 'Invalid GST state code'),
  pincode: z.string().regex(/^[1-9][0-9]{5}$/, 'Enter a valid 6-digit Indian pincode'),
});

export const createOrderSchema = z.object({
  customerName: z.string().trim().min(2).max(120),
  customerEmail: z.string().trim().toLowerCase().email().max(160),
  customerPhone: z
    .string()
    .trim()
    .regex(/^\+?[0-9]{10,14}$/, 'Enter a valid phone number'),
  customerGstin: z
    .string()
    .trim()
    .toUpperCase()
    .regex(gstinRegex, 'Invalid 15-character GSTIN')
    .optional()
    .or(z.literal('')),
  shippingAddress: shippingAddressSchema,
  items: z.array(cartItemInputSchema).min(1).max(30),
  couponCode: z.string().trim().max(40).optional(),
  turnstileToken: z.string().min(10).optional(),
});

export const trackOrderSchema = z
  .object({
    orderToken: z.string().min(16).optional(),
    orderNumber: z.string().trim().min(6).max(40).optional(),
    email: z.string().trim().toLowerCase().email().optional(),
    turnstileToken: z.string().min(10).optional(),
  })
  .refine(
    (data) => Boolean(data.orderToken) || (Boolean(data.orderNumber) && Boolean(data.email)),
    'Provide a tracking link token or both order number and email.',
  );

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type TrackOrderInput = z.infer<typeof trackOrderSchema>;
