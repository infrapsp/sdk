import { z } from 'npm:@hono/zod-openapi@1.4.0';
import { TransactionChargebackStatus } from '../../../modules/types/transaction_chargeback/types.ts';

export const RestrictUpdateTransactionChargebackBodySchema = z.object({
  status: z.enum([
    TransactionChargebackStatus.DISPUTING,
    TransactionChargebackStatus.WON,
    TransactionChargebackStatus.LOST,
    TransactionChargebackStatus.GUARANTEED,
    TransactionChargebackStatus.CANCELED,
  ]).openapi({ description: 'Chargeback status', example: TransactionChargebackStatus.WON }),
  guaranteeAmount: z.number().int().nonnegative().optional().openapi({
    description:
      'Amount in cents returned by the chargeback guarantee. Only allowed with status guaranteed; defaults to the full hold amount, 0 returns nothing',
    example: 5000,
  }),
});

export type RestrictUpdateTransactionChargebackBodyDto = z.infer<typeof RestrictUpdateTransactionChargebackBodySchema>;
