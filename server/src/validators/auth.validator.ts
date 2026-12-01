import { z } from "zod";

export const signupSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  email: z.string().trim().toLowerCase().email("Enter a valid email address"),
  phone: z.string().trim().min(1, "Phone number is required"),
  company: z
    .string()
    .trim()
    .nullish()
    .transform((v) => (v ? v : null)),
  password: z.string().min(6, "Password must be at least 6 characters long").max(128),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().min(1),
  password: z.string().min(1),
});

export type SignupData = z.infer<typeof signupSchema>;
export type LoginData = z.infer<typeof loginSchema>;
