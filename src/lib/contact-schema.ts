import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  subject: z.string().trim().min(3, "Please add a short subject.").max(140, "Subject is too long."),
  message: z.string().trim().min(20, "Message should be at least 20 characters.").max(4000, "Message is too long."),
  // Honeypot: real users never see or fill this field.
  company: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = Exclude<keyof ContactInput, "company">;
