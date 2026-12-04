import { contactRequestSchema } from '../_shared/contact-schemas.ts';

const request = { templateName: 'pitch-diagnostic', templateData: { email: 'test@example.com', pitch: 'Un pitch suffisamment long' } };
const assert = (value: boolean) => { if (!value) throw new Error('Assertion failed'); };

Deno.test('accepts the public diagnostic request', () => {
  assert(contactRequestSchema.safeParse(request).success);
});
Deno.test('rejects recipient override', () => {
  assert(!contactRequestSchema.safeParse({ ...request, recipientEmail: 'other@example.com' }).success);
});
Deno.test('rejects invalid email on the server', () => {
  assert(!contactRequestSchema.safeParse({ ...request, templateData: { email: 'bad@', pitch: 'Un pitch suffisamment long' } }).success);
});
Deno.test('rejects a pitch above 5000 characters on the server', () => {
  assert(!contactRequestSchema.safeParse({ ...request, templateData: { email: 'test@example.com', pitch: 'x'.repeat(5001) } }).success);
});
Deno.test('rejects unknown templates', () => {
  assert(!contactRequestSchema.safeParse({ ...request, templateName: 'arbitrary' }).success);
});