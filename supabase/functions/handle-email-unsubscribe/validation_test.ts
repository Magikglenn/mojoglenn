import { unsubscribeTokenSchema } from '../_shared/unsubscribe-validation.ts';

Deno.test('only accepts 64-character hexadecimal unsubscribe tokens', () => {
  if (!unsubscribeTokenSchema.safeParse('a'.repeat(64)).success) throw new Error('Valid token rejected');
  for (const value of ['a'.repeat(63), 'z'.repeat(64), {}, null]) {
    if (unsubscribeTokenSchema.safeParse(value).success) throw new Error('Invalid token accepted');
  }
});