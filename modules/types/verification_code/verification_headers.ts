import { z } from 'npm:@hono/zod-openapi@1.4.0';

export const VerificationHeadersSchema = z.object({
  'x-verification-id': z.string().openapi({
    description: 'verificationId returned by POST /v1/auth/verification-codes/verify for this action',
    example: 'V1StGXR8_Z5jdHi6B-myT',
  }),
});
