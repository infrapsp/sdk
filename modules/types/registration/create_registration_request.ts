import { z } from 'npm:@hono/zod-openapi@1.4.0';
import { ZodSchemas } from '../../../modules/types/zod.ts';
import { DocumentType, MerchantPlatform } from '../../../modules/types/merchant/types.ts';
import { ZodRefines } from '../../../modules/types/zod.ts';

export const StoreUrlSchema = ZodSchemas.httpsUrl()
  .refine((value) => /\.[a-z]{2,}$/i.test(URL.parse(value)?.hostname ?? ''), 'url must have a valid domain');

export const CreateRegistrationBodySchema = z.object({
  documentNumber: ZodSchemas.document().openapi({ description: 'cpf or cnpj number without punctuation', example: '88550339997', type: 'string' }),
  documentType: z.enum(DocumentType).openapi({ description: 'cpf or cnpj', example: DocumentType.CPF }),
  // Opcionais até o front novo subir; sem url a CAF ainda coleta a loja
  platform: z.enum(MerchantPlatform).optional().openapi({
    description: 'ecommerce platform the merchant sells on; copied to the merchant on approval',
    example: MerchantPlatform.LOJA_INTEGRADA,
  }),
  variables: z.object({
    url: StoreUrlSchema.optional().openapi({ description: 'store url; becomes the merchant url on approval', example: 'https://minhaloja.com.br' }),
  }).catchall(z.string()).optional().openapi({
    description: 'variables to be used in the onboarding template',
    example: {
      redirectTo: 'https://example.com/redirect',
      url: 'https://minhaloja.com.br',
    },
  }),
}).transform((dto, ctx) => {
  ZodRefines.matchDocument(ctx, dto.documentNumber, dto.documentType);
  return dto;
});

export type CreateRegistrationBodyDto = z.infer<typeof CreateRegistrationBodySchema>;
