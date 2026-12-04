import { z } from "npm:zod@3.25.76";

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

export const contactRequestSchema = z.discriminatedUnion("templateName", [
  z.object({ templateName: z.literal("conference-contact"), templateData: conferenceContactSchema, honeypot: z.string().max(200).default(""), idempotencyKey: z.string().max(320).optional() }).strict(),
  z.object({ templateName: z.literal("ateliers-contact"), templateData: atelierContactSchema, honeypot: z.string().max(200).default(""), idempotencyKey: z.string().max(320).optional() }).strict(),
  z.object({ templateName: z.literal("pitch-diagnostic"), templateData: pitchContactSchema, honeypot: z.string().max(200).default(""), idempotencyKey: z.string().max(320).optional() }).strict(),
]);
