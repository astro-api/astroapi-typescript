import type { RequestConfig } from '../types/config';

import {
  AnnualProfectionRequest,
  ProfectionTimelineRequest,
  TraditionalAnalysisRequest,
} from '../types/requests';
import {
  AnnualProfectionResponse,
  DignitiesAnalysisResponse,
  ProfectionTimelineResponse,
  ProfectionsAnalysisResponse,
  TraditionalAnalysisResponse,
  TraditionalCapabilitiesResponse,
  TraditionalGlossaryResponse,
  TraditionalLotsResponse,
} from '../types/responses';
import type { HttpHelper } from '../utils/http';
import {
  validateAnnualProfectionRequest,
  validateProfectionTimelineRequest,
  validateTraditionalAnalysisRequest,
} from '../utils/validators';
import { BaseCategoryClient } from './BaseCategoryClient';

/**
 * Client for traditional/classical astrology techniques including dignities,
 * Arabic lots, profections, and Hellenistic methods.
 *
 * @example
 * ```typescript
 * const client = new AstrologyClient({ apiKey: 'your-api-key' });
 *
 * // Get traditional dignities analysis
 * const dignities = await client.traditional.getDignitiesAnalysis({
 *   subject: { birth_data: { ... } }
 * });
 *
 * // Calculate annual profection
 * const profection = await client.traditional.getAnnualProfection({
 *   subject: { birth_data: { ... } },
 *   year: 2024
 * });
 * ```
 */
export class TraditionalClient extends BaseCategoryClient {
  private static readonly API_PREFIX = '/api/v3/traditional';

  constructor(http: HttpHelper) {
    super(http, TraditionalClient.API_PREFIX);
  }

  /**
   * Get comprehensive traditional astrology analysis.
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Traditional analysis with sect, dignities, lots
   */
  async getAnalysis(
    request: TraditionalAnalysisRequest,
    config?: RequestConfig,
  ): Promise<TraditionalAnalysisResponse> {
    validateTraditionalAnalysisRequest(request);
    return this.http.post<TraditionalAnalysisRequest, TraditionalAnalysisResponse>(
      this.buildUrl('analysis'),
      request,
      config,
    );
  }

  /**
   * Analyze essential dignities (domicile, exaltation, triplicity, etc.).
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Dignities for each planet
   */
  async getDignitiesAnalysis(
    request: TraditionalAnalysisRequest,
    config?: RequestConfig,
  ): Promise<DignitiesAnalysisResponse> {
    validateTraditionalAnalysisRequest(request, 'TraditionalDignitiesRequest');
    return this.http.post<TraditionalAnalysisRequest, DignitiesAnalysisResponse>(
      this.buildUrl('dignities'),
      request,
      config,
    );
  }

  /**
   * Calculate Arabic/Hellenistic lots (Part of Fortune, Spirit, etc.).
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Calculated lots with positions
   */
  async getLotsAnalysis(
    request: TraditionalAnalysisRequest,
    config?: RequestConfig,
  ): Promise<TraditionalLotsResponse> {
    validateTraditionalAnalysisRequest(request, 'TraditionalLotsRequest');
    return this.http.post<TraditionalAnalysisRequest, TraditionalLotsResponse>(
      this.buildUrl('lots'),
      request,
      config,
    );
  }

  /**
   * Analyze profections (annual house progression technique).
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Profection analysis
   */
  async getProfectionsAnalysis(
    request: TraditionalAnalysisRequest,
    config?: RequestConfig,
  ): Promise<ProfectionsAnalysisResponse> {
    validateTraditionalAnalysisRequest(request, 'TraditionalProfectionsRequest');
    return this.http.post<TraditionalAnalysisRequest, ProfectionsAnalysisResponse>(
      this.buildUrl('profections'),
      request,
      config,
    );
  }

  /**
   * Calculate annual profection for a specific year.
   *
   * @param request - Subject birth data and target year
   * @param config - Optional HTTP request configuration
   * @returns Annual profection with lord of the year
   */
  async getAnnualProfection(
    request: AnnualProfectionRequest,
    config?: RequestConfig,
  ): Promise<AnnualProfectionResponse> {
    validateAnnualProfectionRequest(request);
    return this.http.post<AnnualProfectionRequest, AnnualProfectionResponse>(
      this.buildUrl('analysis', 'annual-profection'),
      request,
      config,
    );
  }

  /**
   * Get profection timeline showing progression through houses.
   *
   * @param request - Subject birth data and year range
   * @param config - Optional HTTP request configuration
   * @returns Timeline of profected houses
   */
  async getProfectionTimeline(
    request: ProfectionTimelineRequest,
    config?: RequestConfig,
  ): Promise<ProfectionTimelineResponse> {
    validateProfectionTimelineRequest(request);
    return this.http.post<ProfectionTimelineRequest, ProfectionTimelineResponse>(
      this.buildUrl('analysis', 'profection-timeline'),
      request,
      config,
    );
  }

  /**
   * Get glossary of traditional astrological points.
   *
   * @param config - Optional HTTP request configuration
   * @returns Traditional points definitions
   */
  async getTraditionalPointsGlossary(
    config?: RequestConfig,
  ): Promise<TraditionalGlossaryResponse> {
    return this.http.get<TraditionalGlossaryResponse>(
      this.buildUrl('glossary', 'traditional-points'),
      config,
    );
  }

  /**
   * Get glossary of essential dignities.
   *
   * @param config - Optional HTTP request configuration
   * @returns Dignities definitions
   */
  async getDignitiesGlossary(config?: RequestConfig): Promise<TraditionalGlossaryResponse> {
    return this.http.get<TraditionalGlossaryResponse>(
      this.buildUrl('glossary', 'dignities'),
      config,
    );
  }

  /**
   * Get glossary of profection houses and their meanings.
   *
   * @param config - Optional HTTP request configuration
   * @returns Profection house meanings
   */
  async getProfectionHousesGlossary(
    config?: RequestConfig,
  ): Promise<TraditionalGlossaryResponse> {
    return this.http.get<TraditionalGlossaryResponse>(
      this.buildUrl('glossary', 'profection-houses'),
      config,
    );
  }

  /**
   * Get supported traditional astrology capabilities.
   *
   * @param config - Optional HTTP request configuration
   * @returns Available features and options
   */
  async getCapabilities(config?: RequestConfig): Promise<TraditionalCapabilitiesResponse> {
    return this.http.get<TraditionalCapabilitiesResponse>(
      this.buildUrl('capabilities'),
      config,
    );
  }
}


