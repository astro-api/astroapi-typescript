import type { RequestConfig } from '../types/config';

import type {
  GlobalDataRequest,
  LunarMetricsRequest,
  PlanetaryPositionsRequest,
} from '../types/requests';
import type {
  AspectsResponse,
  CurrentMomentResponse,
  EnhancedAspectsResponse,
  EnhancedLunarMetricsResponse,
  EnhancedPositionsResponse,
  GlobalPositionsResponse,
  HouseCuspsResponse,
  LunarMetricsResponse,
  PlanetaryPositionsResponse,
} from '../types/responses';
import type { HttpHelper } from '../utils/http';
import { BaseCategoryClient } from './BaseCategoryClient';
import {
  validateDateTimeLocation,
  validateGlobalDataRequest,
  validateSubject,
} from '../utils/validators';

/**
 * Client for astronomical data calculations including planetary positions,
 * aspects, house cusps, and lunar metrics.
 *
 * @example
 * ```typescript
 * const client = new AstrologyClient({ apiKey: 'your-api-key' });
 *
 * // Get planetary positions for a birth chart
 * const positions = await client.data.getPositions({
 *   subject: {
 *     birth_data: {
 *       year: 1990, month: 5, day: 11,
 *       hour: 14, minute: 30,
 *       city: 'London', country_code: 'GB'
 *     }
 *   }
 * });
 * console.log(positions.positions[0].sign); // e.g., "Taurus"
 * ```
 */
export class DataClient extends BaseCategoryClient {
  private static readonly API_PREFIX = '/api/v3/data';

  constructor(http: HttpHelper) {
    super(http, DataClient.API_PREFIX);
  }

  /**
   * Calculate planetary positions for a subject's birth chart.
   * Returns positions of all planets in zodiac signs with degrees.
   *
   * @param request - Subject birth data containing year, month, day, hour, minute, city, country_code
   * @param config - Optional HTTP request configuration (timeout, headers)
   * @returns Array of planetary positions with sign, degree, and retrograde status
   *
   * @example
   * ```typescript
   * const result = await client.data.getPositions({
   *   subject: {
   *     name: 'Demo User',
   *     birth_data: {
   *       year: 1990, month: 5, day: 11,
   *       hour: 18, minute: 15,
   *       city: 'London', country_code: 'GB',
   *       timezone: 'Europe/London'
   *     }
   *   }
   * });
   * // Access first planet: result.positions[0].sign
   * ```
   *
   * @see https://api.astrology-api.io/rapidoc#/data/positions
   */
  async getPositions(
    request: PlanetaryPositionsRequest,
    config?: RequestConfig,
  ): Promise<PlanetaryPositionsResponse> {
    validateSubject(request.subject, 'PlanetaryPositionsRequest');
    return this.http.post<PlanetaryPositionsRequest, PlanetaryPositionsResponse>(
      this.buildUrl('positions'),
      request,
      config,
    );
  }

  /**
   * Calculate enhanced planetary positions with traditional dignity information.
   * Includes domicile, exaltation, detriment, fall, and sect analysis.
   *
   * @param request - Subject birth data containing year, month, day, hour, minute, city, country_code
   * @param config - Optional HTTP request configuration (timeout, headers)
   * @returns Enhanced positions with dignity_overview, sect_info, and traditional_points
   *
   * @example
   * ```typescript
   * const result = await client.data.getEnhancedPositions({
   *   subject: { birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'London', country_code: 'GB' } }
   * });
   * // Check dignities: result.dignity_overview?.dignified_planets
   * ```
   *
   * @see https://api.astrology-api.io/rapidoc#/data/enhanced-positions
   */
  async getEnhancedPositions(
    request: PlanetaryPositionsRequest,
    config?: RequestConfig,
  ): Promise<EnhancedPositionsResponse> {
    validateSubject(request.subject, 'EnhancedPositionsRequest');
    return this.http.post<PlanetaryPositionsRequest, EnhancedPositionsResponse>(
      this.buildUrl('positions', 'enhanced'),
      request,
      config,
    );
  }

  /**
   * Calculate planetary positions for a specific date, time, and location.
   * Unlike getPositions, this does not require a birth subject - useful for transit calculations.
   *
   * @param request - Date/time/location data with year, month, day, hour, minute, city, country_code
   * @param config - Optional HTTP request configuration (timeout, headers)
   * @returns Array of planetary positions for the specified moment
   *
   * @example
   * ```typescript
   * const result = await client.data.getGlobalPositions({
   *   datetime_location: {
   *     year: 2024, month: 5, day: 11,
   *     hour: 12, minute: 0,
   *     city: 'New York', country_code: 'US'
   *   }
   * });
   * ```
   *
   * @see https://api.astrology-api.io/rapidoc#/data/global-positions
   */
  async getGlobalPositions(
    request: GlobalDataRequest,
    config?: RequestConfig,
  ): Promise<GlobalPositionsResponse> {
    validateGlobalDataRequest(request, 'GlobalDataRequest');
    return this.http.post<GlobalDataRequest, GlobalPositionsResponse>(
      this.buildUrl('global-positions'),
      request,
      config,
    );
  }

  /**
   * Calculate aspects (angular relationships) between planets in a birth chart.
   * Returns conjunctions, sextiles, squares, trines, oppositions, etc.
   *
   * @param request - Subject birth data containing year, month, day, hour, minute, city, country_code
   * @param config - Optional HTTP request configuration (timeout, headers)
   * @returns Array of aspects with planet pairs, aspect type, and orb
   *
   * @example
   * ```typescript
   * const result = await client.data.getAspects({
   *   subject: { birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'London', country_code: 'GB' } }
   * });
   * // result.aspects[0] = { planet1: 'Sun', planet2: 'Moon', aspect: 'trine', orb: 2.5 }
   * ```
   *
   * @see https://api.astrology-api.io/rapidoc#/data/aspects
   */
  async getAspects(
    request: PlanetaryPositionsRequest,
    config?: RequestConfig,
  ): Promise<AspectsResponse> {
    validateSubject(request.subject, 'AspectsRequest');
    return this.http.post<PlanetaryPositionsRequest, AspectsResponse>(
      this.buildUrl('aspects'),
      request,
      config,
    );
  }

  /**
   * Calculate enhanced aspects with traditional astrology interpretations.
   * Includes reception analysis, mutual receptions, and aspect strength.
   *
   * @param request - Subject birth data containing year, month, day, hour, minute, city, country_code
   * @param config - Optional HTTP request configuration (timeout, headers)
   * @returns Enhanced aspects with reception_summary, strongest_aspects, and sect_overview
   *
   * @example
   * ```typescript
   * const result = await client.data.getEnhancedAspects({
   *   subject: { birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'London', country_code: 'GB' } }
   * });
   * // result.mutual_receptions - planets in mutual reception
   * ```
   *
   * @see https://api.astrology-api.io/rapidoc#/data/enhanced-aspects
   */
  async getEnhancedAspects(
    request: PlanetaryPositionsRequest,
    config?: RequestConfig,
  ): Promise<EnhancedAspectsResponse> {
    validateSubject(request.subject, 'EnhancedAspectsRequest');
    return this.http.post<PlanetaryPositionsRequest, EnhancedAspectsResponse>(
      this.buildUrl('aspects', 'enhanced'),
      request,
      config,
    );
  }

  /**
   * Calculate house cusps (boundaries) for the 12 astrological houses.
   * Returns degree positions where each house begins.
   *
   * @param request - Subject birth data with optional house_system preference (default: Placidus)
   * @param config - Optional HTTP request configuration (timeout, headers)
   * @returns Array of 12 house cusps with sign and degree for each house
   *
   * @example
   * ```typescript
   * const result = await client.data.getHouseCusps({
   *   subject: { birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'London', country_code: 'GB' } }
   * });
   * // result.house_cusps[0] = { house: 1, sign: 'Virgo', degree: 15.5 }
   * ```
   *
   * @see https://api.astrology-api.io/rapidoc#/data/house-cusps
   */
  async getHouseCusps(
    request: PlanetaryPositionsRequest,
    config?: RequestConfig,
  ): Promise<HouseCuspsResponse> {
    validateSubject(request.subject, 'HouseCuspsRequest');
    return this.http.post<PlanetaryPositionsRequest, HouseCuspsResponse>(
      this.buildUrl('house-cusps'),
      request,
      config,
    );
  }

  /**
   * Calculate lunar metrics including Moon phase, illumination, and void-of-course status.
   *
   * @param request - Date/time/location for lunar calculation
   * @param config - Optional HTTP request configuration (timeout, headers)
   * @returns Lunar phase name, illumination percentage, void-of-course boolean
   *
   * @example
   * ```typescript
   * const result = await client.data.getLunarMetrics({
   *   datetime_location: {
   *     year: 2024, month: 5, day: 11,
   *     hour: 12, minute: 0,
   *     city: 'New York', country_code: 'US'
   *   }
   * });
   * // result.phase_name, result.illumination, result.void_of_course
   * ```
   *
   * @see https://api.astrology-api.io/rapidoc#/data/lunar-metrics
   */
  async getLunarMetrics(
    request: LunarMetricsRequest,
    config?: RequestConfig,
  ): Promise<LunarMetricsResponse> {
    validateDateTimeLocation(request.datetime_location, 'LunarMetricsRequest.datetime_location');
    return this.http.post<LunarMetricsRequest, LunarMetricsResponse>(
      this.buildUrl('lunar-metrics'),
      request,
      config,
    );
  }

  /**
   * Calculate enhanced lunar metrics with traditional astrology interpretations.
   * Includes lunar dignities, mansion analysis, electional guidance, and timing windows.
   *
   * @param request - Date/time/location for enhanced lunar calculation
   * @param config - Optional HTTP request configuration (timeout, headers)
   * @returns Enhanced metrics with lunar_dignities, electional_guidance, upcoming_windows
   *
   * @example
   * ```typescript
   * const result = await client.data.getEnhancedLunarMetrics({
   *   datetime_location: {
   *     year: 2024, month: 5, day: 11,
   *     hour: 12, minute: 0,
   *     city: 'New York', country_code: 'US'
   *   }
   * });
   * // result.electional_guidance?.favorable_for - activities favored by current Moon
   * ```
   *
   * @see https://api.astrology-api.io/rapidoc#/data/enhanced-lunar-metrics
   */
  async getEnhancedLunarMetrics(
    request: LunarMetricsRequest,
    config?: RequestConfig,
  ): Promise<EnhancedLunarMetricsResponse> {
    validateDateTimeLocation(
      request.datetime_location,
      'EnhancedLunarMetricsRequest.datetime_location',
    );
    return this.http.post<LunarMetricsRequest, EnhancedLunarMetricsResponse>(
      this.buildUrl('lunar-metrics', 'enhanced'),
      request,
      config,
    );
  }

  /**
   * Get current planetary positions and lunar data for the present moment.
   * Useful for real-time transit monitoring without specifying date/time.
   *
   * @param config - Optional HTTP request configuration (timeout, headers)
   * @returns Current moment data including planetary positions
   *
   * @example
   * ```typescript
   * const now = await client.data.getCurrentMoment();
   * // Returns positions for the current server time
   * ```
   *
   * @see https://api.astrology-api.io/rapidoc#/data/now
   */
  async getCurrentMoment(config?: RequestConfig): Promise<CurrentMomentResponse> {
    return this.http.get<CurrentMomentResponse>(this.buildUrl('now'), config);
  }
}

