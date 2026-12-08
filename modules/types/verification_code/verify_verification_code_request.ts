import { z } from 'npm:@hono/zod-openapi@1.4.0';

export const VerifyVerificationCodeBodySchema = z.object({
  code: z.string().min(1).max(16).openapi({ description: 'code sent to the logged user email', example: '123456' }),
});

export type VerifyVerificationCodeBodyDto = z.infer<typeof VerifyVerificationCodeBodySchema>;
