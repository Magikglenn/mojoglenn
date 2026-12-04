import { describe, expect, test } from "bun:test";
import { atelierContactSchema, conferenceContactSchema, pitchContactSchema, isEmailQueued } from "./contact-validation.ts";

const contact = { nom: "Glenn", entreprise: "MOJO", email: "test@example.com", telephone: "", message: "Demande de renseignements" };
describe("Contact validation", () => {
  test("accepts a complete conference request", () => {
    expect(conferenceContactSchema.safeParse({ ...contact, conference: "SIMPLE!", date: "" }).success).toBe(true);
  });
  test("rejects invalid email addresses", () => {
    expect(pitchContactSchema.safeParse({ email: "bad@", pitch: "Un pitch complet" }).success).toBe(false);
  });
  test("rejects messages longer than 1200 characters", () => {
    expect(atelierContactSchema.safeParse({ ...contact, format: "Demi-journée", message: "x".repeat(1201) }).success).toBe(false);
  });
  test("rejects unsupported workshop formats", () => {
    expect(atelierContactSchema.safeParse({ ...contact, format: "unexpected" }).success).toBe(false);
  });
  test("rejects pitches shorter than 10 characters", () => {
    expect(pitchContactSchema.safeParse({ email: contact.email, pitch: "123456789" }).success).toBe(false);
  });
  test("rejects pitches longer than 5000 characters", () => {
    expect(pitchContactSchema.safeParse({ email: contact.email, pitch: "x".repeat(5001) }).success).toBe(false);
  });
  test("never treats suppression as successful queueing", () => {
    expect(isEmailQueued({ success: false, reason: "email_suppressed" })).toBe(false);
    expect(isEmailQueued({ success: true, queued: true })).toBe(true);
    expect(isEmailQueued({ success: true })).toBe(false);
  });
});