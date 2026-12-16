import { z } from 'npm:@hono/zod-openapi@1.4.0';

export const UpdateExternalUserEmailBodySchema = z.object({
  email: z.email().max(128).openapi({ description: 'new login and 2FA email', example: 'new-owner@email.com' }),
});

export const ConfirmMyEmailChangeBodySchema = z.object({
  code: z.string().min(1).max(16).openapi({ description: 'code sent to the new email', example: '123456' }),
});

export const UpdateExternalUserEmailParamsSchema = z.object({
  id: z.string().min(1).max(64).openapi({ description: 'externalUserId (logto user id)', example: 'u7k2m9x4p1qz' }),
});

export type UpdateExternalUserEmailBodyDto = z.infer<typeof UpdateExternalUserEmailBodySchema>;
export type ConfirmMyEmailChangeBodyDto = z.infer<typeof ConfirmMyEmailChangeBodySchema>;
