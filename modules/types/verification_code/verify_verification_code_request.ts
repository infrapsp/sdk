import { z } from 'npm:@hono/zod-openapi@1.4.0';
import { VerificationAction } from '../../../modules/types/verification_code/types.ts';

export const VerifyVerificationCodeBodySchema = z.object({
  code: z.string().min(1).max(16).openapi({ description: 'code sent to the logged user email', example: '123456' }),
  action: z.enum(VerificationAction).openapi({
    description: 'protected action the verificationId will be accepted for',
    example: VerificationAction.BANK_ACCOUNT_UPDATE,
  }),
});

export type VerifyVerificationCodeBodyDto = z.infer<typeof VerifyVerificationCodeBodySchema>;
