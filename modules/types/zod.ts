import { z } from 'npm:@hono/zod-openapi@1.4.0';
import { isValidCpf } from '../../modules/utils/cpf.ts';
import { isValidCnpj } from '../../modules/utils/cnpj.ts';
import { DocumentType } from '../../modules/types/merchant/types.ts';
import { AuthScope } from '../../modules/types/auth/types.ts';

export const ZodSchemas = {
  httpsUrl: () => z.url().refine((value) => URL.parse(value)?.protocol === 'https:', 'url must use https'),
  datetime: () => z.iso.datetime().pipe(z.coerce.date()).or(z.date()),
  elasticDate: () => z.iso.datetime({ offset: true }).pipe(z.coerce.date()),
  nanoid: () => z.string().length(21).regex(/^[0-9a-zA-Z_]+$/),
  document: () =>
    z.custom<string>((data) => {
      if (typeof data === 'string') {
        if (data.length === 11) {
          return isValidCpf(data);
        } else if (data.length === 14) {
          return isValidCnpj(data);
        }
      } else {
        return false;
      }
    }, { message: 'Invalid document' }).openapi({ type: 'string' }),
  cpf: () =>
    z.custom<string>((data) => typeof data === 'string' ? isValidCpf(data) : false, { message: 'Invalid document' }).openapi({ type: 'string' }),
  cnpj: () =>
    z.custom<string>((data) => typeof data === 'string' ? isValidCnpj(data) : false, { message: 'Invalid document' }).openapi({ type: 'string' }),
  alphanumeric: () => z.string().regex(/^[0-9a-zA-Z]+$/),
  alphanumericWithSpace: () => z.string().regex(/^[0-9a-zA-Z ]+$/),
  alphanumericWithDash: () => z.string().regex(/^[0-9a-zA-Z-]+$/),
  numeric: () => z.string().regex(/^[0-9]+$/),
  phone: () => z.string().regex(/^\+[0-9]{3,15}$/),
  authScope: () => z.string().regex(new RegExp(`^(${Object.values(AuthScope).join('|')}):(read|write|all)$`), 'Invalid scope'),
  stringArray: <T extends z.ZodType>(e: T) => z.preprocess((val) => val ? String(val).split(',') : [], z.array(e)),
  stringBoolean: () => z.string().transform((data) => JSON.parse(data)).pipe(z.boolean()),
  dateString: () =>
    z.string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, 'should be in the format YYYY-MM-DD')
      .refine((date) => !Number.isNaN(new Date(`${date}T00:00:00.000Z`).getTime()), 'should be a valid date'),
  futureDateString: () =>
    z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((date) => {
      const today = new Date();
      const expiration = new Date(date);
      return expiration > today;
    }, 'Expiration date must be in the future and in the format YYYY-MM-DD'),
};

export const ZodHelpers = {
  issue(ctx: z.RefinementCtx, property: string, message: string) {
    return ctx.addIssue({
      path: [property],
      code: 'custom',
      message,
    });
  },
};

export const ZodRefines = {
  matchDocument: (ctx: z.RefinementCtx, number: string, type: DocumentType) => {
    if (type === DocumentType.CPF && number.length !== 11) {
      ZodHelpers.issue(ctx, 'documentNumber', 'Invalid document');
    }

    if (type === DocumentType.CNPJ && number.length !== 14) {
      ZodHelpers.issue(ctx, 'documentNumber', 'Invalid document');
    }
  },

  validDateRange(ctx: z.RefinementCtx, from: Date, to: Date, maximumRangeMs: number, fieldName?: string) {
    const range = to.getTime() - from.getTime();

    if (range < 0) {
      ZodHelpers.issue(ctx, fieldName ?? '', 'LTE date should be greater than GTE');
    }

    if (range > maximumRangeMs) {
      ZodHelpers.issue(ctx, fieldName ?? '', 'Date range surpasses maximum range of ' + maximumRangeMs + 'ms');
    }
  },

  hasCompanyData(ctx: z.RefinementCtx, companyName: string | undefined | null, documentType: DocumentType, fieldName?: string) {
    if (companyName && documentType === DocumentType.CPF) {
      ZodHelpers.issue(ctx, fieldName ?? '', 'Cannot be set for documentType cpf.');
    }
    if (!companyName && documentType === DocumentType.CNPJ) {
      ZodHelpers.issue(ctx, fieldName ?? '', 'Required for documentType cnpj.');
    }
  },
};
