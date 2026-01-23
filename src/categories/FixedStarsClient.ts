import type { RequestConfig } from '../types/config';

import {
  FixedStarsConjunctionsRequest,
  FixedStarsPositionsRequest,
  FixedStarsReportRequest,
} from '../types/requests';
import {
  FixedStarsConjunctionsResponse,
  FixedStarsPositionsResponse,
  FixedStarsPresetsResponse,
  FixedStarsReportResponse,
} from '../types/responses';
import type { HttpHelper } from '../utils/http';
import {
  validateFixedStarsConjunctionsRequest,
  validateFixedStarsPositionsRequest,
  validateFixedStarsReportRequest,
} from '../utils/validators';
import { BaseCategoryClient } from './BaseCategoryClient';

/**
 * Client for fixed star astrology including star positions, conjunctions with
 * natal planets, and interpretive reports.
 *
 * @example
 * ```typescript
 * const client = new AstrologyClient({ apiKey: 'your-api-key' });
 *
 * // Get fixed star positions
 * const positions = await client.fixedStars.getPositions({
 *   datetime_location: { year: 2024, month: 5, day: 11, hour: 12, minute: 0, city: 'London', country_code: 'GB' }
 * });
 *
 * // Check fixed star conjunctions with natal chart
 * const conjunctions = await client.fixedStars.getConjunctions({
 *   subject: { birth_data: { ... } },
 *   orb: 1.5
 * });
 * ```
 */
export class FixedStarsClient extends BaseCategoryClient {
  private static readonly API_PREFIX = '/api/v3/fixed-stars';

  constructor(http: HttpHelper) {
    super(http, FixedStarsClient.API_PREFIX);
  }

  /**
   * Get positions of fixed stars for a given date/time.
   *
   * @param request - Date/time/location and star selection
   * @param config - Optional HTTP request configuration
   * @returns Fixed star positions with coordinates
   */
  async getPositions(
    request: FixedStarsPositionsRequest,
    config?: RequestConfig,
  ): Promise<FixedStarsPositionsResponse> {
    validateFixedStarsPositionsRequest(request);
    return this.http.post<FixedStarsPositionsRequest, FixedStarsPositionsResponse>(
      this.buildUrl('positions'),
      request,
      config,
    );
  }

  /**
   * Find fixed stars conjunct natal planets.
   *
   * @param request - Subject birth data and orb
   * @param config - Optional HTTP request configuration
   * @returns Fixed star conjunctions with natal positions
   */
  async getConjunctions(
    request: FixedStarsConjunctionsRequest,
    config?: RequestConfig,
  ): Promise<FixedStarsConjunctionsResponse> {
    validateFixedStarsConjunctionsRequest(request);
    return this.http.post<FixedStarsConjunctionsRequest, FixedStarsConjunctionsResponse>(
      this.buildUrl('conjunctions'),
      request,
      config,
    );
  }

  /**
   * Generate fixed stars interpretation report.
   *
   * @param request - Subject birth data and report options
   * @param config - Optional HTTP request configuration
   * @returns Fixed stars report with interpretations
   */
  async generateReport(
    request: FixedStarsReportRequest,
    config?: RequestConfig,
  ): Promise<FixedStarsReportResponse> {
    validateFixedStarsReportRequest(request);
    return this.http.post<FixedStarsReportRequest, FixedStarsReportResponse>(
      this.buildUrl('report'),
      request,
      config,
    );
  }

  /**
   * Get available fixed star presets (Royal Stars, Behenian, etc.).
   *
   * @param config - Optional HTTP request configuration
   * @returns Available star presets
   */
  async getPresets(config?: RequestConfig): Promise<FixedStarsPresetsResponse> {
    return this.http.get<FixedStarsPresetsResponse>(this.buildUrl('presets'), config);
  }
}

