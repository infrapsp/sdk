import { AsyncResult } from '../../../modules/types/result.ts';
import { validateResponse } from '../../../modules/infrapsp/validate_response.ts';
import { isError } from '../../../modules/errors/is_error.ts';
import type { HttpClient } from '../../../modules/http/http_client.ts';
import type { z } from 'npm:@hono/zod-openapi@1.4.0';
import {
  ConfirmMyEmailChangeBodySchema,
  UpdateExternalUserEmailBodySchema,
} from '../../../modules/types/external_user/update_external_user_email_request.ts';

export class ExternalUserHandler {
  constructor(private readonly httpClient: HttpClient) {}

  async requestMyEmailChange(
    body: z.input<typeof UpdateExternalUserEmailBodySchema>,
    verificationId: string,
    requestInit: RequestInit = {},
  ): AsyncResult<undefined> {
    const response = await this.httpClient.post('/v1/auth/me/email', {
      ...requestInit,
      body: JSON.stringify(body),
      headers: {
        ...requestInit.headers,
        'Content-Type': 'application/json',
        'x-verification-id': verificationId,
      },
    });

    if (isError(response)) return response;

    if (response.status >= 200 && response.status < 300) {
      return validateResponse({ data: undefined, status: response.status });
    }

    return validateResponse({ data: await response.json(), status: response.status });
  }

  async confirmMyEmailChange(body: z.input<typeof ConfirmMyEmailChangeBodySchema>, requestInit: RequestInit = {}): AsyncResult<undefined> {
    const response = await this.httpClient.post('/v1/auth/me/email/verify', {
      ...requestInit,
      body: JSON.stringify(body),
      headers: {
        ...requestInit.headers,
        'Content-Type': 'application/json',
      },
    });

    if (isError(response)) return response;

    if (response.status >= 200 && response.status < 300) {
      return validateResponse({ data: undefined, status: response.status });
    }

    return validateResponse({ data: await response.json(), status: response.status });
  }

  async updateEmail(
    id: string,
    body: z.input<typeof UpdateExternalUserEmailBodySchema>,
    verificationId: string,
    requestInit: RequestInit = {},
  ): AsyncResult<undefined> {
    const response = await this.httpClient.patch(`/v1/auth/external-users/${id}/email`, {
      ...requestInit,
      body: JSON.stringify(body),
      headers: {
        ...requestInit.headers,
        'Content-Type': 'application/json',
        'x-verification-id': verificationId,
      },
    });

    if (isError(response)) return response;

    if (response.status >= 200 && response.status < 300) {
      return validateResponse({ data: undefined, status: response.status });
    }

    return validateResponse({ data: await response.json(), status: response.status });
  }
}
