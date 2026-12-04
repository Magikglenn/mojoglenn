import { z } from 'npm:zod@3.25.76';

export const unsubscribeTokenSchema = z.string().regex(/^[a-f0-9]{64}$/);