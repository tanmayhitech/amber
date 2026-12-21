import { z } from 'zod';

export const couponValidateSchema = z.object({
  code: z.string().trim().min(2).max(40),
  subtotalPaise: z.number().int().min(0).max(1_000_000_000),
});

export const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(160),
  source: z.enum(['footer', 'popup', 'checkout']).default('footer'),
  turnstileToken: z.string().min(10).optional(),
});

export const inquirySchema = z.object({
  inquiryType: z.enum(['bulk_quote', 'dealer', 'technical', 'general']),
  fullName: z.string().trim().min(2).max(120),
  companyName: z.string().trim().max(140).optional(),
  email: z.string().trim().toLowerCase().email().max(160),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9]{10,14}$/, 'Enter a valid phone number')
    .optional()
    .or(z.literal('')),
  city: z.string().trim().max(80).optional(),
  gstin: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/)
    .optional()
    .or(z.literal('')),
  message: z.string().trim().min(10).max(2000),
  turnstileToken: z.string().min(10).optional(),
});

export const razorpayOrderCreateSchema = z.object({
  orderToken: z.string().min(16),
});

export const razorpayVerifySchema = z.object({
  orderToken: z.string().min(16),
  razorpayOrderId: z.string().min(6),
  razorpayPaymentId: z.string().min(6),
  razorpaySignature: z.string().min(16),
});
