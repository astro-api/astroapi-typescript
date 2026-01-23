import type { RequestConfig } from '../types/config';

import type { GlobalAnalysisRequest, PersonalAnalysisRequest } from '../types/requests';
import type { GlobalAnalysisResponse, PersonalAnalysisResponse } from '../types/responses';
import type { HttpHelper } from '../utils/http';
import { validateGlobalAnalysisRequest, validatePersonalAnalysisRequest } from '../utils/validators';
import { BaseCategoryClient } from './BaseCategoryClient';

const ENHANCED_CHARTS_PREFIX = '/api/v3/enhanced_charts';

/**
 * Client for enhanced analysis combining traditional techniques with modern UI-friendly output.
 * Provides both analysis data and chart visualizations.
 *
 * @example
 * ```typescript
 * const client = new AstrologyClient({ apiKey: 'your-api-key' });
 *
 * // Get enhanced personal analysis
 * const analysis = await client.enhanced.getPersonalAnalysis({
 *   subject: { birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'London', country_code: 'GB' } }
 * });
 *
 * // Get enhanced analysis with chart data
 * const chartData = await client.enhanced.getPersonalAnalysisChart({
 *   subject: { birth_data: { ... } }
 * });
 * ```
 */
export class EnhancedClient extends BaseCategoryClient {
  private static readonly API_PREFIX = '/api/v3/enhanced';

  constructor(http: HttpHelper) {
    super(http, EnhancedClient.API_PREFIX);
  }

  /**
   * Get enhanced global analysis for a date/time (no birth chart).
   *
   * @param request - Date/time/location for analysis
   * @param config - Optional HTTP request configuration
   * @returns Enhanced global analysis with traditional techniques
   */
  async getGlobalAnalysis(
    request: GlobalAnalysisRequest,
    config?: RequestConfig,
  ): Promise<GlobalAnalysisResponse> {
    validateGlobalAnalysisRequest(request);
    return this.http.post<GlobalAnalysisRequest, GlobalAnalysisResponse>(
      this.buildUrl('global-analysis'),
      request,
      config,
    );
  }

  /**
   * Get enhanced personal analysis based on birth chart.
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Enhanced personal analysis with traditional techniques
   */
  async getPersonalAnalysis(
    request: PersonalAnalysisRequest,
    config?: RequestConfig,
  ): Promise<PersonalAnalysisResponse> {
    validatePersonalAnalysisRequest(request);
    return this.http.post<PersonalAnalysisRequest, PersonalAnalysisResponse>(
      this.buildUrl('personal-analysis'),
      request,
      config,
    );
  }

  /**
   * Get enhanced global analysis with chart visualization data.
   *
   * @param request - Date/time/location for analysis
   * @param config - Optional HTTP request configuration
   * @returns Analysis with chart rendering data
   */
  async getGlobalAnalysisChart(
    request: GlobalAnalysisRequest,
    config?: RequestConfig,
  ): Promise<GlobalAnalysisResponse> {
    validateGlobalAnalysisRequest(request);
    return this.http.post<GlobalAnalysisRequest, GlobalAnalysisResponse>(
      this.buildCustomUrl(ENHANCED_CHARTS_PREFIX, 'global-analysis'),
      request,
      config,
    );
  }

  /**
   * Get enhanced personal analysis with chart visualization data.
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Personal analysis with chart rendering data
   */
  async getPersonalAnalysisChart(
    request: PersonalAnalysisRequest,
    config?: RequestConfig,
  ): Promise<PersonalAnalysisResponse> {
    validatePersonalAnalysisRequest(request);
    return this.http.post<PersonalAnalysisRequest, PersonalAnalysisResponse>(
      this.buildCustomUrl(ENHANCED_CHARTS_PREFIX, 'personal-analysis'),
      request,
      config,
    );
  }
}

