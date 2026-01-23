import type { RequestConfig } from '../types/config';

import {
  LunarCalendarParams,
  LunarEventsRequest,
  LunarMansionsRequest,
  LunarPhasesRequest,
  VoidOfCourseRequest,
} from '../types/requests';
import {
  LunarCalendarResponse,
  LunarEventsResponse,
  LunarMansionsResponse,
  LunarPhasesResponse,
  VoidOfCourseResponse,
} from '../types/responses';
import type { HttpHelper } from '../utils/http';
import {
  validateLunarCalendarParams,
  validateLunarCalendarYear,
  validateLunarEventsRequest,
  validateLunarMansionsRequest,
  validateLunarPhasesRequest,
  validateVoidOfCourseRequest,
} from '../utils/validators';
import { BaseCategoryClient } from './BaseCategoryClient';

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
 * Client for lunar data including Moon phases, void-of-course periods,
 * lunar mansions, and lunar calendar.
 *
 * @example
 * ```typescript
 * const client = new AstrologyClient({ apiKey: 'your-api-key' });
 *
 * // Get Moon phases for a date range
 * const phases = await client.lunar.getPhases({
 *   date_range: { start: '2024-01-01', end: '2024-01-31' }
 * });
 *
 * // Get void-of-course Moon periods
 * const voc = await client.lunar.getVoidOfCourse({
 *   date_range: { start: '2024-01-01', end: '2024-01-07' }
 * });
 * ```
 */
export class LunarClient extends BaseCategoryClient {
  private static readonly API_PREFIX = '/api/v3/lunar';

  constructor(http: HttpHelper) {
    super(http, LunarClient.API_PREFIX);
  }

  /**
   * Get Moon phase dates within a date range.
   *
   * @param request - Date range for phase lookup
   * @param config - Optional HTTP request configuration
   * @returns Moon phases (new, first quarter, full, last quarter)
   */
  async getPhases(
    request: LunarPhasesRequest,
    config?: RequestConfig,
  ): Promise<LunarPhasesResponse> {
    validateLunarPhasesRequest(request);
    return this.http.post<LunarPhasesRequest, LunarPhasesResponse>(
      this.buildUrl('phases'),
      request,
      config,
    );
  }

  /**
   * Get lunar events (ingresses, aspects) within a date range.
   *
   * @param request - Date range and event filters
   * @param config - Optional HTTP request configuration
   * @returns Lunar events with dates
   */
  async getEvents(
    request: LunarEventsRequest,
    config?: RequestConfig,
  ): Promise<LunarEventsResponse> {
    validateLunarEventsRequest(request);
    return this.http.post<LunarEventsRequest, LunarEventsResponse>(
      this.buildUrl('events'),
      request,
      config,
    );
  }

  /**
   * Get lunar mansions (28 Arabic/Indian lunar stations).
   *
   * @param request - Date/time and optional mansion system
   * @param config - Optional HTTP request configuration
   * @returns Current lunar mansion with interpretations
   */
  async getMansions(
    request: LunarMansionsRequest,
    config?: RequestConfig,
  ): Promise<LunarMansionsResponse> {
    validateLunarMansionsRequest(request);
    return this.http.post<LunarMansionsRequest, LunarMansionsResponse>(
      this.buildUrl('mansions'),
      request,
      config,
    );
  }

  /**
   * Get void-of-course Moon periods within a date range.
   *
   * @param request - Date range for void-of-course lookup
   * @param config - Optional HTTP request configuration
   * @returns Void-of-course periods with start/end times
   */
  async getVoidOfCourse(
    request: VoidOfCourseRequest,
    config?: RequestConfig,
  ): Promise<VoidOfCourseResponse> {
    validateVoidOfCourseRequest(request);
    return this.http.post<VoidOfCourseRequest, VoidOfCourseResponse>(
      this.buildUrl('void-of-course'),
      request,
      config,
    );
  }

  /**
   * Get lunar calendar for a year with phases and events.
   *
   * @param year - Year for calendar (e.g., 2024)
   * @param params - Optional calendar parameters
   * @param config - Optional HTTP request configuration
   * @returns Complete lunar calendar for the year
   */
  async getCalendar(
    year: number,
    params?: LunarCalendarParams,
    config?: RequestConfig,
  ): Promise<LunarCalendarResponse> {
    validateLunarCalendarYear(year);
    const normalizedParams = validateLunarCalendarParams(params);
    const requestConfig = mergeConfigWithParams(
      config,
      normalizedParams as Record<string, string | number | boolean | null | undefined> | undefined,
    );

    return this.http.get<LunarCalendarResponse>(this.buildUrl('calendar', year), requestConfig);
  }
}

