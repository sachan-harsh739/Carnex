import { z } from "zod";

/*
 * Validation rules shared by the browser forms and the API. The API always
 * re-validates: browser checks are only for faster feedback.
 */

export const emailSchema = z
  .string({ error: "Enter your email address." })
  .trim()
  .toLowerCase()
  .min(1, "Enter your email address.")
  .max(255, "Email is too long.")
  .email("Enter a valid email address.");

export const passwordRules = [
  { id: "length", label: "8+ characters", test: (p) => p.length >= 8 },
  { id: "number", label: "A number", test: (p) => /\d/.test(p) },
  { id: "case", label: "Upper & lower case", test: (p) => /[a-z]/.test(p) && /[A-Z]/.test(p) },
  { id: "symbol", label: "A symbol (recommended)", test: (p) => /[^A-Za-z0-9]/.test(p), optional: true },
];

/** 0–4 score used by the strength meter. */
export function passwordScore(p) {
  if (!p) return 0;
  let score = passwordRules.filter((r) => r.test(p)).length;
  if (p.length >= 12 && score === 4) score = 4;
  return Math.min(score, 4);
}

export const passwordSchema = z
  .string({ error: "Enter a password." })
  .min(8, "Use at least 8 characters.")
  .max(72, "Use 72 characters or fewer.")
  .refine((p) => /\d/.test(p), "Include at least one number.")
  .refine((p) => /[a-z]/.test(p) && /[A-Z]/.test(p), "Use both upper and lower case letters.");

export const mobileSchema = z
  .string({ error: "Enter your mobile number." })
  .transform((v) => v.replace(/[\s-]/g, "").replace(/^\+?91/, ""))
  .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."));

export const pincodeSchema = z
  .string({ error: "Enter a pincode." })
  .trim()
  .regex(/^[1-9]\d{5}$/, "Enter a valid 6-digit pincode.");

export const otpSchema = z
  .string({ error: "Enter the 6-digit code." })
  .trim()
  .regex(/^\d{6}$/, "Enter the 6-digit code.");

export const registerSchema = z
  .object({
    fullName: z.string({ error: "Enter your full name." }).trim().min(2, "Enter your full name.").max(120, "Name is too long."),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string({ error: "Confirm your password." }),
    mobile: mobileSchema,
    pincode: pincodeSchema,
    acceptTerms: z.literal(true, { error: "You need to accept the Terms to create an account." }),
    whatsappConsent: z.boolean().default(false),
    marketingConsent: z.boolean().default(false),
  })
  .refine((d) => d.password === d.confirmPassword, { path: ["confirmPassword"], message: "Passwords don’t match." });

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string({ error: "Enter your password." }).min(1, "Enter your password.").max(200),
  remember: z.boolean().default(false),
});

export const staffLoginSchema = z.object({
  email: emailSchema,
  password: z.string({ error: "Enter your password." }).min(1, "Enter your password.").max(200),
  code: z.string().trim().optional().default(""),
  backupCode: z.string().trim().optional().default(""),
  trustDevice: z.boolean().default(false),
});

export const verifyEmailSchema = z.object({ email: emailSchema, code: otpSchema });

export const resetPasswordSchema = z
  .object({ token: z.string().min(20).max(200), password: passwordSchema, confirmPassword: z.string() })
  .refine((d) => d.password === d.confirmPassword, { path: ["confirmPassword"], message: "Passwords don’t match." });

export const GSTIN_RE = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
export const PAN_RE = /^[A-Z]{5}\d{4}[A-Z]$/;

export const DEALER_BRANDS = ["Hyundai", "Maruti Suzuki", "Tata", "Mahindra", "Kia", "Toyota", "Honda", "MG", "Skoda", "Volkswagen"];

export const dealerApplicationSchema = z.object({
  legalName: z.string({ error: "Enter the dealership’s legal name." }).trim().min(3, "Enter the dealership’s legal name.").max(200),
  gstin: z
    .string({ error: "Enter the GSTIN." })
    .trim()
    .toUpperCase()
    .regex(GSTIN_RE, "Enter a valid 15-character GSTIN, e.g. 09AAACH7409R1ZZ."),
  pincode: pincodeSchema,
  ownerName: z.string({ error: "Enter the owner’s name." }).trim().min(2, "Enter the owner’s name.").max(120),
  ownerPan: z.string({ error: "Enter the owner’s PAN." }).trim().toUpperCase().regex(PAN_RE, "Enter a valid PAN, e.g. ABCDE1234F."),
  email: emailSchema,
  mobile: mobileSchema,
  brands: z.array(z.enum(DEALER_BRANDS)).min(1, "Pick at least one car company."),
  acceptTerms: z.literal(true, { error: "Please confirm your dealer agreement permits listing." }),
});

export const SUPPORT_CATEGORIES = [
  { id: "booking", label: "Booking & payments" },
  { id: "refund", label: "Cancellation & refunds" },
  { id: "offers", label: "Dealer offers & prices" },
  { id: "delivery", label: "Delivery & registration" },
  { id: "account", label: "Account & login" },
  { id: "privacy", label: "Privacy & safety" },
  { id: "dealer", label: "Dealer partnership" },
  { id: "other", label: "Something else" },
];

export const supportTicketSchema = z.object({
  type: z.enum(["contact", "problem"]),
  category: z.enum(SUPPORT_CATEGORIES.map((c) => c.id), { error: "Choose a topic." }),
  name: z.string({ error: "Enter your name." }).trim().min(2, "Enter your name.").max(120),
  email: emailSchema,
  bookingRef: z
    .string()
    .trim()
    .toUpperCase()
    .max(20)
    .regex(/^$|^CNX-[A-Z0-9]{6}$/, "Booking references look like CNX-AB12CD.")
    .optional()
    .default(""),
  subject: z.string({ error: "Add a short subject." }).trim().min(4, "Add a short subject.").max(160),
  message: z.string({ error: "Describe what happened." }).trim().min(20, "Please add a few more details (20+ characters).").max(4000),
});

export const faqSchema = z.object({
  category: z.enum(["getting-started", "offers", "prices", "booking", "finance", "delivery", "privacy", "dealers"]),
  question: z.string().trim().min(5).max(255),
  answer: z.string().trim().min(10).max(5000),
  isPopular: z.boolean().default(false),
  isPublished: z.boolean().default(true),
  sortOrder: z.coerce.number().int().min(0).max(10000).default(0),
});
