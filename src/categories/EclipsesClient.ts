import type { RequestConfig } from '../types/config';

import {
  EclipseInterpretationRequest,
  EclipseNatalCheckRequest,
  UpcomingEclipsesParams,
} from '../types/requests';
import {
  EclipseInterpretationResponse,
  EclipseNatalCheckResponse,
  EclipseUpcomingResponse,
} from '../types/responses';
import type { HttpHelper } from '../utils/http';
import { BaseCategoryClient } from './BaseCategoryClient';
import {
  validateEclipseInterpretationRequest,
  validateEclipseNatalCheckRequest,
  validateUpcomingEclipsesParams,
} from '../utils/validators';

const mergeConfigWithParams = (
  config: RequestConfig | undefined,
  params?: Record<string, string | number | boolean | null | undefined>,
): RequestConfig | undefined => {
  if (!params || Object.keys(params).length === 0) {
    return config;
  }

  return {
    ...(config ?? {}),
    params: {
      ...(config?.params ?? {}),
      ...params,
    },
  };
};

/**
 * Client for eclipse data including upcoming eclipses, natal impact analysis,
 * and eclipse interpretations.
 *
 * @example
 * ```typescript
 * const client = new AstrologyClient({ apiKey: 'your-api-key' });
 *
 * // Get upcoming eclipses
 * const eclipses = await client.eclipses.getUpcoming({ limit: 5 });
 *
 * // Check eclipse impact on natal chart
 * const impact = await client.eclipses.checkNatalImpact({
 *   subject: { birth_data: { ... } },
 *   eclipse_date: '2024-04-08'
 * });
 * ```
 */
export class EclipsesClient extends BaseCategoryClient {
  private static readonly API_PREFIX = '/api/v3/eclipses';

  constructor(http: HttpHelper) {
    super(http, EclipsesClient.API_PREFIX);
  }

  /**
   * Get list of upcoming solar and lunar eclipses.
   *
   * @param params - Optional filters (type, limit, after_date)
   * @param config - Optional HTTP request configuration
   * @returns List of upcoming eclipses
   */
  async getUpcoming(
    params?: UpcomingEclipsesParams,
    config?: RequestConfig,
  ): Promise<EclipseUpcomingResponse> {
    const normalizedParams = validateUpcomingEclipsesParams(params);
    const requestConfig = mergeConfigWithParams(config, normalizedParams as Record<string, string | number | boolean | null | undefined>);
    return this.http.get<EclipseUpcomingResponse>(this.buildUrl('upcoming'), requestConfig);
  }

  /**
   * Check how an eclipse impacts a natal chart.
   *
   * @param request - Subject birth data and eclipse date
   * @param config - Optional HTTP request configuration
   * @returns Eclipse impact analysis on natal positions
   */
  async checkNatalImpact(
    request: EclipseNatalCheckRequest,
    config?: RequestConfig,
  ): Promise<EclipseNatalCheckResponse> {
    validateEclipseNatalCheckRequest(request);
    return this.http.post<EclipseNatalCheckRequest, EclipseNatalCheckResponse>(
      this.buildUrl('natal-check'),
      request,
      config,
    );
  }

  /**
   * Get interpretation for a specific eclipse.
   *
   * @param request - Eclipse date and optional subject
   * @param config - Optional HTTP request configuration
   * @returns Eclipse interpretation text
   */
  async getInterpretation(
    request: EclipseInterpretationRequest,
    config?: RequestConfig,
  ): Promise<EclipseInterpretationResponse> {
    validateEclipseInterpretationRequest(request);
    return this.http.post<EclipseInterpretationRequest, EclipseInterpretationResponse>(
      this.buildUrl('interpretation'),
      request,
      config,
    );
  }
}

