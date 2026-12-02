import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(200),
  phone: z.string().trim().min(1, "Phone number is required").max(50),
  email: z.string().trim().email("Enter a valid email address").max(320),
  message: z.string().trim().min(1, "Message is required").max(5000),
});

export const submitterIpSchema = z.string().trim().min(1, "IP address is required").max(64);

export type ContactData = z.infer<typeof contactSchema>;
