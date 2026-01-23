import type { RequestConfig } from '../types/config';

import type {
  CompositeChartRequest,
  DirectionRequest,
  LunarReturnRequest,
  LunarReturnTransitRequest,
  NatalChartRequest,
  NatalTransitRequest,
  ProgressionRequest,
  SolarReturnRequest,
  SolarReturnTransitRequest,
  SynastryChartRequest,
  TransitChartRequest,
} from '../types';
import type {
  CompositeChartResponse,
  DirectionChartResponse,
  LunarReturnChartResponse,
  LunarReturnTransitChartResponse,
  NatalChartResponse,
  NatalTransitChartResponse,
  ProgressionChartResponse,
  SolarReturnChartResponse,
  SolarReturnTransitChartResponse,
  SynastryChartResponse,
  TransitChartResponse,
} from '../types/responses';
import type { HttpHelper } from '../utils/http';
import { BaseCategoryClient } from './BaseCategoryClient';
import {
  validateArcRate,
  validateDateRange,
  validateDateTimeLocation,
  validateDirectionTypeValue,
  validateIsoDateString,
  validateOptionalDateRange,
  validateOptionalDateTimeLocation,
  validateOrbValue,
  validateProgressionTypeValue,
  validateReturnYear,
  validateSubject,
} from '../utils/validators';

/**
 * Client for generating astrological charts including natal, synastry, composite,
 * transit, solar/lunar return, progressions, and directions.
 *
 * @example
 * ```typescript
 * const client = new AstrologyClient({ apiKey: 'your-api-key' });
 *
 * // Generate natal birth chart
 * const chart = await client.charts.getNatalChart({
 *   subject: {
 *     birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'London', country_code: 'GB' }
 *   }
 * });
 * ```
 */
export class ChartsClient extends BaseCategoryClient {
  private static readonly API_PREFIX = '/api/v3/charts';

  constructor(http: HttpHelper) {
    super(http, ChartsClient.API_PREFIX);
  }

  /**
   * Generate a natal (birth) chart with planetary positions, house cusps, and aspects.
   *
   * @param request - Subject birth data containing year, month, day, hour, minute, city, country_code
   * @param config - Optional HTTP request configuration (timeout, headers)
   * @returns Natal chart with subject_data and chart_data (positions, houses, aspects)
   *
   * @example
   * ```typescript
   * const chart = await client.charts.getNatalChart({
   *   subject: {
   *     name: 'Demo User',
   *     birth_data: {
   *       year: 1990, month: 5, day: 11,
   *       hour: 18, minute: 15,
   *       city: 'London', country_code: 'GB'
   *     }
   *   }
   * });
   * console.log(chart.chart_data.planetary_positions);
   * ```
   *
   * @see https://api.astrology-api.io/rapidoc#/charts/natal
   */
  async getNatalChart(
    request: NatalChartRequest,
    config?: RequestConfig,
  ): Promise<NatalChartResponse> {
    validateSubject(request.subject, 'NatalChartRequest.subject');
    return this.http.post<NatalChartRequest, NatalChartResponse>(
      this.buildUrl('natal'),
      request,
      config,
    );
  }

  /**
   * Generate a composite chart combining two birth charts into a single relationship chart.
   * Uses midpoint method to create a "virtual entity" representing the relationship.
   *
   * @param request - Two subjects (subject1, subject2) with their birth data
   * @param config - Optional HTTP request configuration (timeout, headers)
   * @returns Composite chart with merged positions, houses, and relationship aspects
   *
   * @example
   * ```typescript
   * const composite = await client.charts.getCompositeChart({
   *   subject1: { birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'London', country_code: 'GB' } },
   *   subject2: { birth_data: { year: 1992, month: 3, day: 27, hour: 9, minute: 0, city: 'Paris', country_code: 'FR' } }
   * });
   * ```
   *
   * @see https://api.astrology-api.io/rapidoc#/charts/composite
   */
  async getCompositeChart(
    request: CompositeChartRequest,
    config?: RequestConfig,
  ): Promise<CompositeChartResponse> {
    validateSubject(request.subject1, 'CompositeChartRequest.subject1');
    validateSubject(request.subject2, 'CompositeChartRequest.subject2');
    return this.http.post<CompositeChartRequest, CompositeChartResponse>(
      this.buildUrl('composite'),
      request,
      config,
    );
  }

  /**
   * Generate a synastry chart comparing two birth charts side-by-side.
   * Shows aspects between planets of both individuals for compatibility analysis.
   *
   * @param request - Two subjects (subject1, subject2) with their birth data
   * @param config - Optional HTTP request configuration (timeout, headers)
   * @returns Synastry chart with inter-aspects between both charts
   *
   * @example
   * ```typescript
   * const synastry = await client.charts.getSynastryChart({
   *   subject1: { birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'London', country_code: 'GB' } },
   *   subject2: { birth_data: { year: 1992, month: 3, day: 27, hour: 9, minute: 0, city: 'Paris', country_code: 'FR' } }
   * });
   * // synastry.aspects - aspects between person1 and person2 planets
   * ```
   *
   * @see https://api.astrology-api.io/rapidoc#/charts/synastry
   */
  async getSynastryChart(
    request: SynastryChartRequest,
    config?: RequestConfig,
  ): Promise<SynastryChartResponse> {
    validateSubject(request.subject1, 'SynastryChartRequest.subject1');
    validateSubject(request.subject2, 'SynastryChartRequest.subject2');
    return this.http.post<SynastryChartRequest, SynastryChartResponse>(
      this.buildUrl('synastry'),
      request,
      config,
    );
  }

  /**
   * Generate a transit chart comparing current planetary positions to a natal chart.
   * Shows transiting planets' aspects to natal positions.
   *
   * @param request - Natal subject and transit datetime/location
   * @param config - Optional HTTP request configuration (timeout, headers)
   * @returns Transit chart with natal positions, transit positions, and aspects
   *
   * @example
   * ```typescript
   * const transits = await client.charts.getTransitChart({
   *   natal_subject: { birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'London', country_code: 'GB' } },
   *   transit_datetime: { year: 2024, month: 5, day: 11, hour: 12, minute: 0, city: 'New York', country_code: 'US' }
   * });
   * console.log(transits.aspects);  // Transit aspects to natal
   * ```
   *
   * @see https://api.astrology-api.io/rapidoc#/charts/transit
   */
  async getTransitChart(
    request: TransitChartRequest,
    config?: RequestConfig,
  ): Promise<TransitChartResponse> {
    validateSubject(request.natal_subject, 'TransitChartRequest.natal_subject');
    validateDateTimeLocation(request.transit_datetime, 'TransitChartRequest.transit_datetime');
    return this.http.post<TransitChartRequest, TransitChartResponse>(
      this.buildUrl('transit'),
      request,
      config,
    );
  }

  /**
   * Generate a Solar Return chart for a specific year.
   * Cast for the exact moment the Sun returns to its natal position.
   *
   * @param request - Subject, return_year (e.g., 2024), and optional return_location
   * @param config - Optional HTTP request configuration (timeout, headers)
   * @returns Solar Return chart for the specified year
   *
   * @example
   * ```typescript
   * const solarReturn = await client.charts.getSolarReturnChart({
   *   subject: { birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'London', country_code: 'GB' } },
   *   return_year: 2024,
   *   return_location: { city: 'New York', country_code: 'US' }
   * });
   * ```
   *
   * @see https://api.astrology-api.io/rapidoc#/charts/solar-return
   */
  async getSolarReturnChart(
    request: SolarReturnRequest,
    config?: RequestConfig,
  ): Promise<SolarReturnChartResponse> {
    validateSubject(request.subject, 'SolarReturnRequest.subject');
    validateReturnYear(request.return_year, 'SolarReturnRequest.return_year');
    validateOptionalDateTimeLocation(request.return_location, 'SolarReturnRequest.return_location');
    return this.http.post<SolarReturnRequest, SolarReturnChartResponse>(
      this.buildUrl('solar-return'),
      request,
      config,
    );
  }

  /**
   * Generate a Lunar Return chart for a specific date.
   * Cast for the exact moment the Moon returns to its natal position.
   *
   * @param request - Subject, return_date (ISO string), and optional return_location
   * @param config - Optional HTTP request configuration (timeout, headers)
   * @returns Lunar Return chart for the specified date
   *
   * @example
   * ```typescript
   * const lunarReturn = await client.charts.getLunarReturnChart({
   *   subject: { birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'London', country_code: 'GB' } },
   *   return_date: '2024-05-11'
   * });
   * ```
   *
   * @see https://api.astrology-api.io/rapidoc#/charts/lunar-return
   */
  async getLunarReturnChart(
    request: LunarReturnRequest,
    config?: RequestConfig,
  ): Promise<LunarReturnChartResponse> {
    validateSubject(request.subject, 'LunarReturnRequest.subject');
    validateIsoDateString(request.return_date, 'LunarReturnRequest.return_date');
    validateOptionalDateTimeLocation(request.return_location, 'LunarReturnRequest.return_location');
    return this.http.post<LunarReturnRequest, LunarReturnChartResponse>(
      this.buildUrl('lunar-return'),
      request,
      config,
    );
  }

  /**
   * Get transit events during a Solar Return year.
   * Analyzes transits to both natal and Solar Return positions.
   *
   * @param request - Subject, return_year, date_range, and orb settings
   * @param config - Optional HTTP request configuration (timeout, headers)
   * @returns Transit events occurring during the Solar Return year
   *
   * @example
   * ```typescript
   * const srTransits = await client.charts.getSolarReturnTransits({
   *   subject: { birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'London', country_code: 'GB' } },
   *   return_year: 2024,
   *   date_range: { start: '2024-05-11', end: '2025-05-10' },
   *   orb: 1
   * });
   * ```
   *
   * @see https://api.astrology-api.io/rapidoc#/charts/solar-return-transits
   */
  async getSolarReturnTransits(
    request: SolarReturnTransitRequest,
    config?: RequestConfig,
  ): Promise<SolarReturnTransitChartResponse> {
    validateSubject(request.subject, 'SolarReturnTransitRequest.subject');
    validateReturnYear(request.return_year, 'SolarReturnTransitRequest.return_year');
    validateOptionalDateTimeLocation(request.return_location, 'SolarReturnTransitRequest.return_location');
    validateDateRange(request.date_range, 'SolarReturnTransitRequest.date_range');
    validateOrbValue(request.orb, 'SolarReturnTransitRequest.orb');
    return this.http.post<SolarReturnTransitRequest, SolarReturnTransitChartResponse>(
      this.buildUrl('solar-return-transits'),
      request,
      config,
    );
  }

  /**
   * Get transit events during a Lunar Return period.
   * Analyzes transits to both natal and Lunar Return positions.
   *
   * @param request - Subject, return_date, date_range, and orb settings
   * @param config - Optional HTTP request configuration (timeout, headers)
   * @returns Transit events occurring during the Lunar Return period
   *
   * @example
   * ```typescript
   * const lrTransits = await client.charts.getLunarReturnTransits({
   *   subject: { birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'London', country_code: 'GB' } },
   *   return_date: '2024-05-11',
   *   date_range: { start: '2024-05-11', end: '2024-06-08' },
   *   orb: 1
   * });
   * ```
   *
   * @see https://api.astrology-api.io/rapidoc#/charts/lunar-return-transits
   */
  async getLunarReturnTransits(
    request: LunarReturnTransitRequest,
    config?: RequestConfig,
  ): Promise<LunarReturnTransitChartResponse> {
    validateSubject(request.subject, 'LunarReturnTransitRequest.subject');
    validateIsoDateString(request.return_date, 'LunarReturnTransitRequest.return_date');
    validateOptionalDateTimeLocation(request.return_location, 'LunarReturnTransitRequest.return_location');
    validateDateRange(request.date_range, 'LunarReturnTransitRequest.date_range');
    validateOrbValue(request.orb, 'LunarReturnTransitRequest.orb');
    return this.http.post<LunarReturnTransitRequest, LunarReturnTransitChartResponse>(
      this.buildUrl('lunar-return-transits'),
      request,
      config,
    );
  }

  /**
   * Generate a progressed chart showing symbolic planetary movement over time.
   * Supports secondary progressions (day-for-year) and other progression types.
   *
   * @param request - Subject, target_date, progression_type ('secondary', 'tertiary', 'minor')
   * @param config - Optional HTTP request configuration (timeout, headers)
   * @returns Progressed chart positions for the target date
   *
   * @example
   * ```typescript
   * const progressed = await client.charts.getProgressions({
   *   subject: { birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'London', country_code: 'GB' } },
   *   target_date: '2024-05-11',
   *   progression_type: 'secondary'
   * });
   * ```
   *
   * @see https://api.astrology-api.io/rapidoc#/charts/progressions
   */
  async getProgressions(
    request: ProgressionRequest,
    config?: RequestConfig,
  ): Promise<ProgressionChartResponse> {
    validateSubject(request.subject, 'ProgressionRequest.subject');
    validateIsoDateString(request.target_date, 'ProgressionRequest.target_date');
    validateProgressionTypeValue(request.progression_type, 'ProgressionRequest.progression_type');
    validateOptionalDateTimeLocation(request.location ?? undefined, 'ProgressionRequest.location');
    return this.http.post<ProgressionRequest, ProgressionChartResponse>(
      this.buildUrl('progressions'),
      request,
      config,
    );
  }

  /**
   * Generate a directions chart showing arc-based planetary movement.
   * Supports solar arc, Naibod, and other direction methods.
   *
   * @param request - Subject, target_date, direction_type ('solar_arc', 'naibod'), arc_rate
   * @param config - Optional HTTP request configuration (timeout, headers)
   * @returns Directed chart positions for the target date
   *
   * @example
   * ```typescript
   * const directions = await client.charts.getDirections({
   *   subject: { birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'London', country_code: 'GB' } },
   *   target_date: '2024-05-11',
   *   direction_type: 'solar_arc',
   *   arc_rate: 0.9856  // degrees per year
   * });
   * ```
   *
   * @see https://api.astrology-api.io/rapidoc#/charts/directions
   */
  async getDirections(
    request: DirectionRequest,
    config?: RequestConfig,
  ): Promise<DirectionChartResponse> {
    validateSubject(request.subject, 'DirectionRequest.subject');
    validateIsoDateString(request.target_date, 'DirectionRequest.target_date');
    validateDirectionTypeValue(request.direction_type, 'DirectionRequest.direction_type');
    validateArcRate(request.arc_rate, 'DirectionRequest.arc_rate');
    return this.http.post<DirectionRequest, DirectionChartResponse>(
      this.buildUrl('directions'),
      request,
      config,
    );
  }

  /**
   * Get upcoming transit events to a natal chart within a date range.
   * Returns list of exact transit aspects with dates and interpretations.
   *
   * @param request - Subject, optional date_range, and orb settings
   * @param config - Optional HTTP request configuration (timeout, headers)
   * @returns List of transit events with exact dates and aspects
   *
   * @example
   * ```typescript
   * const transits = await client.charts.getNatalTransits({
   *   subject: { birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'London', country_code: 'GB' } },
   *   date_range: { start: '2024-05-01', end: '2024-05-31' },
   *   orb: 1
   * });
   * // transits.events - array of upcoming transit aspects
   * ```
   *
   * @see https://api.astrology-api.io/rapidoc#/charts/natal-transits
   */
  async getNatalTransits(
    request: NatalTransitRequest,
    config?: RequestConfig,
  ): Promise<NatalTransitChartResponse> {
    validateSubject(request.subject, 'NatalTransitRequest.subject');
    validateOptionalDateRange(request.date_range ?? undefined, 'NatalTransitRequest.date_range');
    validateOrbValue(request.orb, 'NatalTransitRequest.orb');
    return this.http.post<NatalTransitRequest, NatalTransitChartResponse>(
      this.buildUrl('natal-transits'),
      request,
      config,
    );
  }
}

