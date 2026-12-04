import { z } from "zod";

const shortText = z.string().trim().min(1).max(100).regex(/^[^\u0000-\u001f\u007f]*$/);
const email = z.string().trim().email().max(255);
const phone = z.string().trim().max(40).regex(/^[0-9+()\-\s]*$/).default("");
const message = z.string().trim().min(1).max(1200);

export const conferenceContactSchema = z.object({
  nom: shortText,
  entreprise: shortText,
  email,
  telephone: phone,
  conference: z.enum(["", "SIMPLE!", "STORYTELLING", "NEUROMARKETING", "Autre / à définir"]),
  date: z.string().trim().max(100),
  message,
}).strict();

export const atelierContactSchema = z.object({
  nom: shortText,
  entreprise: shortText,
  email,
  telephone: phone,
  format: z.enum(["Demi-journée", "Journée complète"]),
  message,
}).strict();

export const pitchContactSchema = z.object({
  email,
  pitch: z.string().trim().min(10).max(5000),
  sentAt: z.string().max(100).optional(),
}).strict();

export const isEmailQueued = (data: unknown): boolean => {
  const result = z.object({ success: z.literal(true), queued: z.literal(true) }).safeParse(data);
  return result.success;
};