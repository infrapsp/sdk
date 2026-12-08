import { AsyncResult } from '../../../modules/types/result.ts';
import { validateResponse } from '../../../modules/infrapsp/validate_response.ts';
import { isError } from '../../../modules/errors/is_error.ts';
import type { HttpClient } from '../../../modules/http/http_client.ts';
import type { z } from 'npm:@hono/zod-openapi@1.4.0';
import { VerifyVerificationCodeBodySchema } from '../../../modules/types/verification_code/verify_verification_code_request.ts';
import { VerifyVerificationCodeResponseDto } from '../../../modules/types/verification_code/verification_code_response.ts';

export class VerificationCodeHandler {
  private readonly basePath = '/v1/auth/verification-codes';

  constructor(private readonly httpClient: HttpClient) {}

  async create(requestInit: RequestInit = {}): AsyncResult<undefined> {
    const response = await this.httpClient.post(this.basePath, requestInit);

    if (isError(response)) return response;

    if (response.status >= 200 && response.status < 300) {
      return validateResponse({ data: undefined, status: response.status });
    }

    return validateResponse({ data: await response.json(), status: response.status });
  }

  async verify(
    body: z.input<typeof VerifyVerificationCodeBodySchema>,
    requestInit: RequestInit = {},
  ): AsyncResult<VerifyVerificationCodeResponseDto> {
    const response = await this.httpClient.post(`${this.basePath}/verify`, {
      ...requestInit,
      body: JSON.stringify(body),
      headers: {
        ...requestInit.headers,
        'Content-Type': 'application/json',
      },
    });

    if (isError(response)) return response;

    return validateResponse({ data: await response.json(), status: response.status });
  }
}
