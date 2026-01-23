import type { RequestConfig } from '../types/config';

import {
  BaZiRequest,
  ChineseYearlyRequest,
  LuckPillarsRequest,
  MultipleSubjectsRequest,
  SingleSubjectRequest,
} from '../types/requests';
import {
  BaZiResponse,
  ChineseCompatibilityResponse,
  ChineseElementsResponse,
  ChineseSolarTermsResponse,
  ChineseYearlyForecastResponse,
  ChineseZodiacResponse,
  LuckPillarsResponse,
  MingGuaResponse,
} from '../types/responses';
import type { HttpHelper } from '../utils/http';
import { BaseCategoryClient } from './BaseCategoryClient';
import {
  normalizeChineseZodiacAnimal,
  validateBaZiRequest,
  validateChineseCompatibilityRequest,
  validateChineseSolarTermsParams,
  validateChineseSolarTermsYear,
  validateChineseYearElementsParams,
  validateChineseYearElementsYear,
  validateChineseYearlyRequest,
  validateChineseZodiacParams,
  validateLuckPillarsRequest,
  validateMingGuaRequest,
} from '../utils/validators';

type ChineseYearElementsParams = Parameters<typeof validateChineseYearElementsParams>[0];
type ChineseSolarTermsParams = Parameters<typeof validateChineseSolarTermsParams>[0];
type ChineseZodiacParams = Parameters<typeof validateChineseZodiacParams>[0];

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
 * Client for Chinese astrology including BaZi (Four Pillars), Chinese zodiac,
 * Ming Gua, Luck Pillars, and compatibility analysis.
 *
 * @example
 * ```typescript
 * const client = new AstrologyClient({ apiKey: 'your-api-key' });
 *
 * // Calculate BaZi (Four Pillars)
 * const bazi = await client.chinese.calculateBaZi({
 *   subject: { birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'Beijing', country_code: 'CN' } }
 * });
 *
 * // Get zodiac animal info
 * const dragon = await client.chinese.getZodiacAnimal('dragon');
 * ```
 */
export class ChineseClient extends BaseCategoryClient {
  private static readonly API_PREFIX = '/api/v3/chinese';

  constructor(http: HttpHelper) {
    super(http, ChineseClient.API_PREFIX);
  }

  /**
   * Calculate BaZi (Four Pillars of Destiny) chart.
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns BaZi chart with Year, Month, Day, Hour pillars
   */
  async calculateBaZi(request: BaZiRequest, config?: RequestConfig): Promise<BaZiResponse> {
    validateBaZiRequest(request);
    return this.http.post<BaZiRequest, BaZiResponse>(this.buildUrl('bazi'), request, config);
  }

  /**
   * Calculate Chinese astrology compatibility between two individuals.
   *
   * @param request - Two subjects with birth data
   * @param config - Optional HTTP request configuration
   * @returns Chinese compatibility analysis
   */
  async calculateCompatibility(
    request: MultipleSubjectsRequest,
    config?: RequestConfig,
  ): Promise<ChineseCompatibilityResponse> {
    validateChineseCompatibilityRequest(request);
    return this.http.post<MultipleSubjectsRequest, ChineseCompatibilityResponse>(
      this.buildUrl('compatibility'),
      request,
      config,
    );
  }

  /**
   * Calculate Luck Pillars (Da Yun) for life periods.
   *
   * @param request - Subject birth data and pillar options
   * @param config - Optional HTTP request configuration
   * @returns Luck Pillars showing 10-year periods
   */
  async calculateLuckPillars(
    request: LuckPillarsRequest,
    config?: RequestConfig,
  ): Promise<LuckPillarsResponse> {
    validateLuckPillarsRequest(request);
    return this.http.post<LuckPillarsRequest, LuckPillarsResponse>(
      this.buildUrl('luck-pillars'),
      request,
      config,
    );
  }

  /**
   * Calculate Ming Gua (Life Gua) number for Feng Shui.
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Ming Gua number and directions
   */
  async calculateMingGua(
    request: SingleSubjectRequest,
    config?: RequestConfig,
  ): Promise<MingGuaResponse> {
    validateMingGuaRequest(request);
    return this.http.post<SingleSubjectRequest, MingGuaResponse>(
      this.buildUrl('ming-gua'),
      request,
      config,
    );
  }

  /**
   * Get Chinese astrology yearly forecast.
   *
   * @param request - Subject birth data and forecast year
   * @param config - Optional HTTP request configuration
   * @returns Yearly forecast based on Chinese astrology
   */
  async getYearlyForecast(
    request: ChineseYearlyRequest,
    config?: RequestConfig,
  ): Promise<ChineseYearlyForecastResponse> {
    validateChineseYearlyRequest(request);
    return this.http.post<ChineseYearlyRequest, ChineseYearlyForecastResponse>(
      this.buildUrl('yearly-forecast'),
      request,
      config,
    );
  }

  /**
   * Analyze the five elements balance for a given year.
   *
   * @param year - Year to analyze (e.g., 2024)
   * @param params - Optional analysis parameters
   * @param config - Optional HTTP request configuration
   * @returns Element balance analysis
   */
  async analyzeYearElements(
    year: number,
    params?: ChineseYearElementsParams,
    config?: RequestConfig,
  ): Promise<ChineseElementsResponse> {
    validateChineseYearElementsYear(year);
    const normalizedParams = validateChineseYearElementsParams(params);
    const requestConfig = mergeConfigWithParams(config, normalizedParams);

    return this.http.get<ChineseElementsResponse>(
      this.buildUrl('elements', 'balance', year),
      requestConfig,
    );
  }

  /**
   * Get the 24 Solar Terms for a given year.
   *
   * @param year - Year to get solar terms for
   * @param params - Optional parameters
   * @param config - Optional HTTP request configuration
   * @returns Solar terms with dates
   */
  async getSolarTerms(
    year: number,
    params?: ChineseSolarTermsParams,
    config?: RequestConfig,
  ): Promise<ChineseSolarTermsResponse> {
    validateChineseSolarTermsYear(year);
    const normalizedParams = validateChineseSolarTermsParams(params);
    const requestConfig = mergeConfigWithParams(config, normalizedParams);

    return this.http.get<ChineseSolarTermsResponse>(
      this.buildUrl('calendar', 'solar-terms', year),
      requestConfig,
    );
  }

  /**
   * Get information about a Chinese zodiac animal.
   *
   * @param animal - Animal name (rat, ox, tiger, rabbit, dragon, snake, horse, goat, monkey, rooster, dog, pig)
   * @param params - Optional parameters
   * @param config - Optional HTTP request configuration
   * @returns Zodiac animal characteristics
   */
  async getZodiacAnimal(
    animal: string,
    params?: ChineseZodiacParams,
    config?: RequestConfig,
  ): Promise<ChineseZodiacResponse> {
    const normalizedAnimal = normalizeChineseZodiacAnimal(animal);
    validateChineseZodiacParams(params);
    const requestConfig = mergeConfigWithParams(config, params ?? undefined);

    return this.http.get<ChineseZodiacResponse>(
      this.buildUrl('zodiac', normalizedAnimal),
      requestConfig,
    );
  }
}

