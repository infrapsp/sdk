import { MerchantPlatform } from '../../../modules/types/merchant/types.ts';

export enum RegistrationStatus {
  CREATED = 'created',
  APPROVED = 'approved',
  PROCESSING = 'processing',
  PENDING = 'pending',
  REFUSED = 'refused',
}

export enum RegistrationType {
  ONBOARDING = 'onboarding',
  REGULARIZATION = 'regularization',
}

// platform vem na criação; o resto só depois da CAF
export type RegistrationMerchantData = { platform?: MerchantPlatform } | {
  platform?: MerchantPlatform;
  url?: string;
  personName: string;
  personEmail: string;
  companyName?: string;
  tradingName: string;
  cnae?: string;
  monthlyBilling: number;
  phoneNumber: string;
  billing: {
    email: string;
    address: {
      zipCode: string;
      line1: string;
      line2?: string;
      neighborhood: string;
      number: string;
    };
  };
};
