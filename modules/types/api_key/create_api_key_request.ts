import { Role } from '../../../modules/types/auth/types.ts';
import { z } from 'npm:@hono/zod-openapi@1.4.0';
import { ZodSchemas } from '../../../modules/types/zod.ts';

export const CreateApiKeyBodySchema = z.object({
  role: z.enum([Role.MERCHANT, Role.CUSTOM]).default(Role.MERCHANT).openapi({
    description: 'base role of the key; custom grants a minimal set of scopes, extended by additionalScopes',
    example: Role.CUSTOM,
  }),
  additionalScopes: z.array(ZodSchemas.authScope()).max(50).default([]).openapi({
    description: 'scopes added to the ones granted by the role, in the format feature:(read|write|all); cannot exceed the scopes of the creator',
    example: ['transaction:read', 'transfer:write'],
  }),
  allowedIps: z.array(z.union([z.ipv4(), z.ipv6(), z.cidrv4(), z.cidrv6()])).max(50).default([]).openapi({
    description: 'IPs or CIDR ranges allowed to use the key; empty allows any IP',
    example: ['203.0.113.7', '198.51.100.0/24'],
  }),
  merchantId: ZodSchemas.nanoid().optional(),
  description: z.string().openapi({ example: 'API key for merchant' }),
  expiresAt: ZodSchemas.datetime().optional().nullable().openapi({ example: '2021-07-29T14:00:00Z' }),
});

export type CreateApiKeyBodyDto = z.infer<typeof CreateApiKeyBodySchema>;
