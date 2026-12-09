import type { SupportedLlmProvider } from "@/lib/auth";
import { z } from "zod";

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export function normalizePhoneNumber(phone: string) {
  return phone.trim().replace(/[\s\-().]/g, "");
}

export const signupSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(120),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(180)
    .transform(normalizeEmail),
  phoneNumber: z
    .string()
    .trim()
    .transform(normalizePhoneNumber)
    .refine(
      (value) => /^\+?\d{10,15}$/.test(value),
      "Please enter a valid phone number (10 to 15 digits).",
    ),
  llmProvider: z.custom<SupportedLlmProvider>(
    (value) => value === "groq" || value === "openrouter",
    "Select Groq or OpenRouter.",
  ),
  llmApiKey: z.string().trim().min(10, "Please enter a valid API key.").max(300),
});

export const loginSchema = signupSchema;

export const adminLoginSchema = z.object({
  password: z.string().min(1),
});

export const chatSchema = z.object({
  caseId: z.string().min(1),
  question: z.string().min(3).max(1000),
});

export const hallucinationSchema = z.object({
  messageId: z.string().min(1),
  reason: z.string().min(5).max(500),
});

export const accusationSchema = z.object({
  caseId: z.string().min(1),
  accusedSuspect: z.string().min(1),
  explanation: z.string().min(20).max(2000),
  selectedEvidence: z.array(z.string()).min(1).max(10),
});

export const resetSchema = z.object({
  type: z.enum(["student", "case", "all"]),
  studentId: z.string().optional(),
  caseId: z.string().optional(),
});
