import type { RequestConfig } from '../types/config';

import {
  ActivePointsQuery,
  CitySearchParams,
  HousesRequest,
  KeywordsRequest,
  LifeAreasRequest,
  PrimaryActivePointsQuery,
} from '../types/requests';
import {
  ActivePointsResponse,
  CountriesResponse,
  ElementsResponse,
  FixedStarsResponse,
  HouseSystemsResponse,
  HousesResponse,
  KeywordsResponse,
  LanguagesResponse,
  LifeAreasResponse,
  PaginatedResponse,
  ThemesResponse,
  ZodiacTypesResponse,
  CityDetails,
} from '../types/responses';
import type { HttpHelper } from '../utils/http';
import { BaseCategoryClient } from './BaseCategoryClient';
import {
  validateActivePointsQuery,
  validateCitySearchParams,
  validateHousesRequest,
  validateKeywordsRequest,
  validateLifeAreasRequest,
  validatePrimaryActivePointsQuery,
} from '../utils/validators';

/**
 * Client for reference data lookups including cities, countries, zodiac elements,
 * house systems, astrological keywords, and more.
 *
 * @example
 * ```typescript
 * const client = new AstrologyClient({ apiKey: 'your-api-key' });
 *
 * // Search for cities
 * const cities = await client.glossary.getCities({ search: 'London', country_code: 'GB' });
 *
 * // Get available house systems
 * const houseSystems = await client.glossary.getHouseSystems();
 * ```
 */
export class GlossaryClient extends BaseCategoryClient {
  private static readonly API_PREFIX = '/api/v3/glossary';

  constructor(http: HttpHelper) {
    super(http, GlossaryClient.API_PREFIX);
  }

  /**
   * Get list of all active astrological points (planets, asteroids, etc.).
   *
   * @param query - Optional filter by type (planet, asteroid, etc.)
   * @param config - Optional HTTP request configuration
   * @returns List of active points
   */
  async getActivePoints(
    query?: ActivePointsQuery,
    config?: RequestConfig,
  ): Promise<ActivePointsResponse> {
    validateActivePointsQuery(query);
    const requestConfig: RequestConfig = {
      ...config,
      params: {
        ...(config?.params ?? {}),
        ...(query?.type ? { type: query.type } : {}),
      },
    };

    return this.http.get<ActivePointsResponse>(this.buildUrl('active-points'), requestConfig);
  }

  /**
   * Get list of primary active points (main planets only).
   *
   * @param query - Optional filter by type
   * @param config - Optional HTTP request configuration
   * @returns List of primary active points
   */
  async getPrimaryActivePoints(
    query?: PrimaryActivePointsQuery,
    config?: RequestConfig,
  ): Promise<ActivePointsResponse> {
    validatePrimaryActivePointsQuery(query);
    const requestConfig: RequestConfig = {
      ...config,
      params: {
        ...(config?.params ?? {}),
        ...(query?.type ? { type: query.type } : {}),
      },
    };

    return this.http.get<ActivePointsResponse>(
      this.buildUrl('active-points', 'primary'),
      requestConfig,
    );
  }

  /**
   * Search for cities by name or country.
   *
   * @param params - Search criteria (search string, country_code, limit, offset)
   * @param config - Optional HTTP request configuration
   * @returns Paginated list of matching cities
   *
   * @example
   * ```typescript
   * const cities = await client.glossary.getCities({ search: 'New York', country_code: 'US' });
   * ```
   */
  async getCities(
    params: CitySearchParams = {},
    config?: RequestConfig,
  ): Promise<PaginatedResponse<CityDetails>> {
    validateCitySearchParams(params);
    const requestConfig: RequestConfig = {
      ...config,
      params: {
        ...(config?.params ?? {}),
        ...params,
      },
    };

    return this.http.get<PaginatedResponse<CityDetails>>(this.buildUrl('cities'), requestConfig);
  }

  /**
   * Get list of all supported countries with ISO codes.
   *
   * @param config - Optional HTTP request configuration
   * @returns List of countries
   */
  async getCountries(config?: RequestConfig): Promise<CountriesResponse> {
    return this.http.get<CountriesResponse>(this.buildUrl('countries'), config);
  }

  /**
   * Get zodiac elements (Fire, Earth, Air, Water).
   *
   * @param config - Optional HTTP request configuration
   * @returns List of elements with descriptions
   */
  async getElements(config?: RequestConfig): Promise<ElementsResponse> {
    return this.http.get<ElementsResponse>(this.buildUrl('elements'), config);
  }

  /**
   * Get list of fixed stars with positions and meanings.
   *
   * @param config - Optional HTTP request configuration
   * @returns List of fixed stars
   */
  async getFixedStars(config?: RequestConfig): Promise<FixedStarsResponse> {
    return this.http.get<FixedStarsResponse>(this.buildUrl('fixed-stars'), config);
  }

  /**
   * Get available house systems (Placidus, Whole Sign, Koch, etc.).
   *
   * @param config - Optional HTTP request configuration
   * @returns List of house systems with codes
   */
  async getHouseSystems(config?: RequestConfig): Promise<HouseSystemsResponse> {
    return this.http.get<HouseSystemsResponse>(this.buildUrl('house-systems'), config);
  }

  /**
   * Get house descriptions and meanings.
   *
   * @param request - Optional house_system preference
   * @param config - Optional HTTP request configuration
   * @returns List of houses with meanings
   */
  async getHouses(request?: HousesRequest, config?: RequestConfig): Promise<HousesResponse> {
    validateHousesRequest(request);
    const requestConfig: RequestConfig = {
      ...config,
      params: {
        ...(config?.params ?? {}),
        ...(request?.house_system ? { house_system: request.house_system } : {}),
      },
    };

    return this.http.get<HousesResponse>(this.buildUrl('houses'), requestConfig);
  }

  /**
   * Get astrological keywords by category.
   *
   * @param request - Optional category filter
   * @param config - Optional HTTP request configuration
   * @returns List of keywords
   */
  async getKeywords(request?: KeywordsRequest, config?: RequestConfig): Promise<KeywordsResponse> {
    validateKeywordsRequest(request);
    const requestConfig: RequestConfig = {
      ...config,
      params: {
        ...(config?.params ?? {}),
        ...(request?.category ? { category: request.category } : {}),
      },
    };

    return this.http.get<KeywordsResponse>(this.buildUrl('keywords'), requestConfig);
  }

  /**
   * Get list of supported languages for interpretations.
   *
   * @param config - Optional HTTP request configuration
   * @returns List of languages
   */
  async getLanguages(config?: RequestConfig): Promise<LanguagesResponse> {
    return this.http.get<LanguagesResponse>(this.buildUrl('languages'), config);
  }

  /**
   * Get life areas associated with astrological houses.
   *
   * @param request - Optional language preference
   * @param config - Optional HTTP request configuration
   * @returns List of life areas
   */
  async getLifeAreas(request?: LifeAreasRequest, config?: RequestConfig): Promise<LifeAreasResponse> {
    validateLifeAreasRequest(request);
    const requestConfig: RequestConfig = {
      ...config,
      params: {
        ...(config?.params ?? {}),
        ...(request?.language ? { language: request.language } : {}),
      },
    };

    return this.http.get<LifeAreasResponse>(this.buildUrl('life-areas'), requestConfig);
  }

  /**
   * Get available themes for chart styling.
   *
   * @param config - Optional HTTP request configuration
   * @returns List of themes
   */
  async getThemes(config?: RequestConfig): Promise<ThemesResponse> {
    return this.http.get<ThemesResponse>(this.buildUrl('themes'), config);
  }

  /**
   * Get zodiac types (Tropical, Sidereal, etc.).
   *
   * @param config - Optional HTTP request configuration
   * @returns List of zodiac types
   */
  async getZodiacTypes(config?: RequestConfig): Promise<ZodiacTypesResponse> {
    return this.http.get<ZodiacTypesResponse>(this.buildUrl('zodiac-types'), config);
  }
}

