import { EmptyObject } from '../../../modules/types/base/types.ts';
import { DocumentType } from '../../../modules/types/merchant/types.ts';

export enum TransferMethod {
  PIX = 'pix',
  SLC = 'slc',
}

export enum TransferStatus {
  CREATED = 'created',
  PROCESSING = 'processing',
  FAILED = 'failed',
  COMPLETED = 'completed',
}

export type TransferPixMethodDestination = {
  pixKey?: string;
  name?: string;
  bank?: string;
  ispb?: string;
  documentNumber?: string;
  receipt?: string;
  accountType?: string;
  documentType?: DocumentType;
  bankBranch?: string;
  accountNumber?: string;
  accountDigit?: string;
  unitReceivableId?: string;
  urContractEffectId?: string;
  urContractEffectProviderId?: string;
  numCtrlCip?: string;
  nuLiquid?: string;
  providerResponse?: TransferProviderResponse;
};

// Resposta do provider com nomes em inglês, sem os dados do pagador
export type TransferProviderResponse = {
  paymentId?: string;
  status?: string;
  batchNumber?: string;
  entryNumber?: string;
  paymentType?: string;
  paymentTypeDescription?: string;
  paymentDate?: string;
  amount?: string;
  companyReference?: string;
  receiptDescription?: string;
  message?: string;
  bank?: string;
  ispb?: string;
  documentNumber?: string;
  name?: string;
  accountType?: string;
  personType?: string;
  pixKey?: string;
  receipt?: string;
  reason?: string;
  rejectionReasons?: { code: string; description: string }[];
  history?: { status: string; date: string; operatorCode: string }[];
};

export type TransferMethodDestination = EmptyObject | TransferPixMethodDestination;
