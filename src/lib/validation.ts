import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain an uppercase letter")
    .regex(/[a-z]/, "Password must contain a lowercase letter")
    .regex(/[0-9]/, "Password must contain a number"),
});

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1, "Password is required"),
});

export const passwordResetRequestSchema = z.object({
  email: z.string().trim().email(),
});

export const passwordResetSchema = z.object({
  token: z.string().trim().min(10, "Invalid token"),
  password: registerSchema.shape.password,
});

const imageSchema = z.object({
  dataUrl: z.string().trim().min(1),
  mimeType: z.string().trim().min(1),
});

export const cardCreateSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required"),
  jobTitle: z.string().trim().optional().or(z.literal("")),
  companyName: z.string().trim().optional().or(z.literal("")),
  email: z.string().trim().email().optional().or(z.literal("")),
  phone: z.string().trim().optional().or(z.literal("")),
  website: z.string().trim().url().optional().or(z.literal("")),
  address: z.string().trim().optional().or(z.literal("")),
  notes: z.string().trim().optional().or(z.literal("")),
  tags: z.array(z.string().trim()).optional(),
  colorTheme: z.string().trim().optional(),
  images: z.array(imageSchema).optional(),
});

export const cardQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(9),
  sortBy: z.enum(["createdAt", "fullName", "companyName"]).default("createdAt"),
  sortDir: z.enum(["asc", "desc"]).default("desc"),
  search: z.string().trim().optional(),
  company: z.string().trim().optional(),
  tag: z.string().trim().optional(),
  name: z.string().trim().optional(),
  email: z.string().trim().optional(),
  createdAfter: z.string().optional(),
  createdBefore: z.string().optional(),
});

export type CardPayload = z.infer<typeof cardCreateSchema>;
