import type { RequestConfig } from '../types/config';

import type {
  ChineseHoroscopeRequest,
  PersonalTextHoroscopeRequest,
  PersonalizedHoroscopeRequest,
  SunSignHoroscopeRequest,
  SunSignMonthlyHoroscopeRequest,
  SunSignWeeklyHoroscopeRequest,
  SunSignYearlyHoroscopeRequest,
  TextHoroscopeRequest,
  TextMonthlyHoroscopeRequest,
  TextWeeklyHoroscopeRequest,
} from '../types';
import type {
  ChineseHoroscopeResponse,
  HoroscopeTextResponse,
  PersonalDailyHoroscopeResponse,
  SunSignMonthlyHoroscopeResponse,
  SunSignWeeklyHoroscopeResponse,
  SunSignYearlyHoroscopeResponse,
} from '../types/responses';
import type { HttpHelper } from '../utils/http';
import { BaseCategoryClient } from './BaseCategoryClient';
import {
  validateChineseHoroscopeRequest,
  validatePersonalTextHoroscopeRequest,
  validatePersonalizedHoroscopeRequest,
  validateSunSignHoroscopeRequest,
  validateSunSignMonthlyHoroscopeRequest,
  validateSunSignWeeklyHoroscopeRequest,
  validateSunSignYearlyHoroscopeRequest,
  validateTextHoroscopeRequest,
  validateTextMonthlyHoroscopeRequest,
  validateTextWeeklyHoroscopeRequest,
} from '../utils/validators';

/**
 * Client for generating horoscope forecasts - personalized daily, weekly, monthly,
 * yearly horoscopes based on birth chart or sun sign.
 *
 * @example
 * ```typescript
 * const client = new AstrologyClient({ apiKey: 'your-api-key' });
 *
 * // Get personalized daily horoscope
 * const daily = await client.horoscope.getPersonalDailyHoroscope({
 *   subject: { birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'London', country_code: 'GB' } }
 * });
 * console.log(daily.overall_theme, daily.life_areas);
 * ```
 */
export class HoroscopeClient extends BaseCategoryClient {
  private static readonly API_PREFIX = '/api/v3/horoscope';

  constructor(http: HttpHelper) {
    super(http, HoroscopeClient.API_PREFIX);
  }

  /**
   * Generate a personalized daily horoscope based on the subject's birth chart.
   * Analyzes current transits to natal positions for a detailed daily forecast.
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Daily horoscope with overall_theme, life_areas, planetary_influences, tips
   *
   * @example
   * ```typescript
   * const daily = await client.horoscope.getPersonalDailyHoroscope({
   *   subject: { birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'London', country_code: 'GB' } }
   * });
   * console.log(daily.overall_rating); // 1-10 scale
   * daily.life_areas.forEach(area => console.log(area.title, area.prediction));
   * ```
   */
  async getPersonalDailyHoroscope(
    request: PersonalizedHoroscopeRequest,
    config?: RequestConfig,
  ): Promise<PersonalDailyHoroscopeResponse> {
    validatePersonalizedHoroscopeRequest(request);
    return this.http.post<PersonalizedHoroscopeRequest, PersonalDailyHoroscopeResponse>(
      this.buildUrl('personal', 'daily'),
      request,
      config,
    );
  }

  /**
   * Generate a personalized daily horoscope as formatted text.
   *
   * @param request - Subject birth data and text formatting options
   * @param config - Optional HTTP request configuration
   * @returns Formatted horoscope text
   */
  async getPersonalDailyHoroscopeText(
    request: PersonalTextHoroscopeRequest,
    config?: RequestConfig,
  ): Promise<HoroscopeTextResponse> {
    validatePersonalTextHoroscopeRequest(request);
    return this.http.post<PersonalTextHoroscopeRequest, HoroscopeTextResponse>(
      this.buildUrl('personal', 'daily', 'text'),
      request,
      config,
    );
  }

  /**
   * Generate a daily horoscope for a zodiac sun sign (not personalized).
   *
   * @param request - Sun sign (e.g., 'Aries', 'Taurus') and optional date
   * @param config - Optional HTTP request configuration
   * @returns Daily horoscope for the specified sign
   *
   * @example
   * ```typescript
   * const aries = await client.horoscope.getSignDailyHoroscope({ sign: 'Aries' });
   * ```
   */
  async getSignDailyHoroscope(
    request: SunSignHoroscopeRequest,
    config?: RequestConfig,
  ): Promise<PersonalDailyHoroscopeResponse> {
    validateSunSignHoroscopeRequest(request);
    return this.http.post<SunSignHoroscopeRequest, PersonalDailyHoroscopeResponse>(
      this.buildUrl('sign', 'daily'),
      request,
      config,
    );
  }

  /**
   * Generate a daily sun sign horoscope as formatted text.
   *
   * @param request - Sun sign and text formatting options
   * @param config - Optional HTTP request configuration
   * @returns Formatted horoscope text
   */
  async getSignDailyHoroscopeText(
    request: TextHoroscopeRequest,
    config?: RequestConfig,
  ): Promise<HoroscopeTextResponse> {
    validateTextHoroscopeRequest(request);
    return this.http.post<TextHoroscopeRequest, HoroscopeTextResponse>(
      this.buildUrl('sign', 'daily', 'text'),
      request,
      config,
    );
  }

  /**
   * Generate a weekly horoscope for a zodiac sun sign.
   *
   * @param request - Sun sign and optional week start date
   * @param config - Optional HTTP request configuration
   * @returns Weekly horoscope for the specified sign
   */
  async getSignWeeklyHoroscope(
    request: SunSignWeeklyHoroscopeRequest,
    config?: RequestConfig,
  ): Promise<SunSignWeeklyHoroscopeResponse> {
    validateSunSignWeeklyHoroscopeRequest(request);
    return this.http.post<SunSignWeeklyHoroscopeRequest, SunSignWeeklyHoroscopeResponse>(
      this.buildUrl('sign', 'weekly'),
      request,
      config,
    );
  }

  /**
   * Generate a weekly sun sign horoscope as formatted text.
   *
   * @param request - Sun sign and text formatting options
   * @param config - Optional HTTP request configuration
   * @returns Formatted weekly horoscope text
   */
  async getSignWeeklyHoroscopeText(
    request: TextWeeklyHoroscopeRequest,
    config?: RequestConfig,
  ): Promise<HoroscopeTextResponse> {
    validateTextWeeklyHoroscopeRequest(request);
    return this.http.post<TextWeeklyHoroscopeRequest, HoroscopeTextResponse>(
      this.buildUrl('sign', 'weekly', 'text'),
      request,
      config,
    );
  }

  /**
   * Generate a monthly horoscope for a zodiac sun sign.
   *
   * @param request - Sun sign and optional month/year
   * @param config - Optional HTTP request configuration
   * @returns Monthly horoscope for the specified sign
   */
  async getSignMonthlyHoroscope(
    request: SunSignMonthlyHoroscopeRequest,
    config?: RequestConfig,
  ): Promise<SunSignMonthlyHoroscopeResponse> {
    validateSunSignMonthlyHoroscopeRequest(request);
    return this.http.post<SunSignMonthlyHoroscopeRequest, SunSignMonthlyHoroscopeResponse>(
      this.buildUrl('sign', 'monthly'),
      request,
      config,
    );
  }

  /**
   * Generate a monthly sun sign horoscope as formatted text.
   *
   * @param request - Sun sign and text formatting options
   * @param config - Optional HTTP request configuration
   * @returns Formatted monthly horoscope text
   */
  async getSignMonthlyHoroscopeText(
    request: TextMonthlyHoroscopeRequest,
    config?: RequestConfig,
  ): Promise<HoroscopeTextResponse> {
    validateTextMonthlyHoroscopeRequest(request);
    return this.http.post<TextMonthlyHoroscopeRequest, HoroscopeTextResponse>(
      this.buildUrl('sign', 'monthly', 'text'),
      request,
      config,
    );
  }

  /**
   * Generate a yearly horoscope for a zodiac sun sign.
   *
   * @param request - Sun sign and optional year
   * @param config - Optional HTTP request configuration
   * @returns Yearly horoscope overview for the specified sign
   */
  async getSignYearlyHoroscope(
    request: SunSignYearlyHoroscopeRequest,
    config?: RequestConfig,
  ): Promise<SunSignYearlyHoroscopeResponse> {
    validateSunSignYearlyHoroscopeRequest(request);
    return this.http.post<SunSignYearlyHoroscopeRequest, SunSignYearlyHoroscopeResponse>(
      this.buildUrl('sign', 'yearly'),
      request,
      config,
    );
  }

  /**
   * Generate a Chinese astrology BaZi-based horoscope.
   *
   * @param request - Birth data for Chinese astrology calculation
   * @param config - Optional HTTP request configuration
   * @returns Chinese astrology horoscope based on Four Pillars (BaZi)
   */
  async getChineseHoroscope(
    request: ChineseHoroscopeRequest,
    config?: RequestConfig,
  ): Promise<ChineseHoroscopeResponse> {
    validateChineseHoroscopeRequest(request);
    return this.http.post<ChineseHoroscopeRequest, ChineseHoroscopeResponse>(
      this.buildUrl('chinese', 'bazi'),
      request,
      config,
    );
  }
}

