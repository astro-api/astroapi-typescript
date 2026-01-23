import type { RequestConfig } from '../types/config';

import { MultipleSubjectsRequest, SingleSubjectRequest } from '../types/requests';
import {
  NumerologyCompatibilityResponse,
  NumerologyComprehensiveResponse,
  NumerologyCoreResponse,
} from '../types/responses';
import type { HttpHelper } from '../utils/http';
import {
  validateNumerologyCompatibilityRequest,
  validateNumerologyComprehensiveRequest,
  validateNumerologyCoreRequest,
} from '../utils/validators';
import { BaseCategoryClient } from './BaseCategoryClient';

/**
 * Client for numerology calculations including core numbers, comprehensive reports,
 * and compatibility analysis.
 *
 * @example
 * ```typescript
 * const client = new AstrologyClient({ apiKey: 'your-api-key' });
 *
 * // Get core numerology numbers
 * const numbers = await client.numerology.getCoreNumbers({
 *   subject: { name: 'John Doe', birth_data: { year: 1990, month: 5, day: 11, ... } }
 * });
 * console.log(numbers.life_path_number, numbers.expression_number);
 * ```
 */
export class NumerologyClient extends BaseCategoryClient {
  private static readonly API_PREFIX = '/api/v3/numerology';

  constructor(http: HttpHelper) {
    super(http, NumerologyClient.API_PREFIX);
  }

  /**
   * Calculate core numerology numbers (Life Path, Expression, Soul Urge, etc.).
   *
   * @param request - Subject with name and birth data
   * @param config - Optional HTTP request configuration
   * @returns Core numerology numbers with meanings
   */
  async getCoreNumbers(
    request: SingleSubjectRequest,
    config?: RequestConfig,
  ): Promise<NumerologyCoreResponse> {
    validateNumerologyCoreRequest(request);
    return this.http.post<SingleSubjectRequest, NumerologyCoreResponse>(
      this.buildUrl('core-numbers'),
      request,
      config,
    );
  }

  /**
   * Generate a comprehensive numerology report.
   *
   * @param request - Subject with name and birth data
   * @param config - Optional HTTP request configuration
   * @returns Full numerology analysis with interpretations
   */
  async getComprehensiveReport(
    request: SingleSubjectRequest,
    config?: RequestConfig,
  ): Promise<NumerologyComprehensiveResponse> {
    validateNumerologyComprehensiveRequest(request);
    return this.http.post<SingleSubjectRequest, NumerologyComprehensiveResponse>(
      this.buildUrl('comprehensive'),
      request,
      config,
    );
  }

  /**
   * Analyze numerological compatibility between two individuals.
   *
   * @param request - Two subjects with names and birth data
   * @param config - Optional HTTP request configuration
   * @returns Numerology compatibility analysis
   */
  async analyzeCompatibility(
    request: MultipleSubjectsRequest,
    config?: RequestConfig,
  ): Promise<NumerologyCompatibilityResponse> {
    validateNumerologyCompatibilityRequest(request);
    return this.http.post<MultipleSubjectsRequest, NumerologyCompatibilityResponse>(
      this.buildUrl('compatibility'),
      request,
      config,
    );
  }
}

