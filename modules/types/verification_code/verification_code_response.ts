import { z } from 'npm:@hono/zod-openapi@1.4.0';

export const VerifyVerificationCodeResponseSchema = z.object({
  verificationId: z.string().openapi({
    description: 'single-use id, valid for 10 minutes and only for the requested action, sent in the x-verification-id header',
    example: 'V1StGXR8_Z5jdHi6B-myT',
  }),
});

export type VerifyVerificationCodeResponseDto = z.infer<typeof VerifyVerificationCodeResponseSchema>;
