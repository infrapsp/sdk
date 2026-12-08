import { z } from 'npm:@hono/zod-openapi@1.4.0';
import { ZodHelpers } from '../../../modules/types/zod.ts';
import { MerchantBankAccountType } from '../../../modules/types/merchant/types.ts';

export const UpdateMerchantBankAccountHeadersSchema = z.object({
  'x-verification-id': z.string().openapi({
    description: 'verificationId returned by POST /v1/auth/verification-codes/verify',
    example: 'V1StGXR8_Z5jdHi6B-myT',
  }),
});

export const UpdateMerchantBankAccountBodySchema = z.object({
  ispb: z.string().min(1).max(8).openapi({ description: 'ispb of the bank', example: '23527532' }),
  bankBranch: z.string().min(1).max(4).openapi({ example: '3741' }),
  accountNumber: z.string().min(1).max(19).openapi({ example: '66736' }),
  accountDigit: z.string().min(1).max(1).openapi({ example: '9' }),
  accountType: z.enum(MerchantBankAccountType).openapi({ example: MerchantBankAccountType.CHECKING }),
}).transform((dto, ctx) => {
  if ([MerchantBankAccountType.CHECKING, MerchantBankAccountType.SAVINGS].includes(dto.accountType) && dto.accountNumber.length > 13) {
    ZodHelpers.issue(ctx, 'accountNumber', 'Account number must be at most 13 characters for checking and savings accounts.');
  }
  return dto;
});

export type UpdateMerchantBankAccountBodyDto = z.infer<typeof UpdateMerchantBankAccountBodySchema>;
