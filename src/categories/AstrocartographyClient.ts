import type { RequestConfig } from '../types/config';

import {
  AstrocartographyLinesRequest,
  AstrocartographyMapRequest,
  CompareLocationsRequest,
  LocationAnalysisRequest,
  ParanMapRequest,
  PowerZonesRequest,
  RelocationChartRequest,
  SearchLocationsRequest,
} from '../types/requests';
import {
  AstrocartographyLinesResponse,
  AstrocartographyMapResponse,
  CompareLocationsResponse,
  LineMeaningsResponse,
  LocationAnalysisResponse,
  ParanMapResponse,
  PowerZonesResponse,
  RelocationChartResponse,
  SearchLocationsResponse,
  SupportedFeaturesResponse,
} from '../types/responses';
import type { HttpHelper } from '../utils/http';
import { BaseCategoryClient } from './BaseCategoryClient';
import {
  validateAstrocartographyLinesRequest,
  validateAstrocartographyMapRequest,
  validateCompareLocationsRequest,
  validateLocationAnalysisRequest,
  validateParanMapRequest,
  validatePowerZonesRequest,
  validateRelocationChartRequest,
  validateSearchLocationsRequest,
} from '../utils/validators';

/**
 * Client for astrocartography (locational astrology) including planetary lines,
 * relocation charts, power zones, and location analysis.
 *
 * @example
 * ```typescript
 * const client = new AstrologyClient({ apiKey: 'your-api-key' });
 *
 * // Get astrocartography lines
 * const lines = await client.astrocartography.getLines({
 *   subject: { birth_data: { ... } }
 * });
 *
 * // Analyze a specific location
 * const analysis = await client.astrocartography.analyzeLocation({
 *   subject: { birth_data: { ... } },
 *   location: { city: 'Tokyo', country_code: 'JP' }
 * });
 * ```
 */
export class AstrocartographyClient extends BaseCategoryClient {
  private static readonly API_PREFIX = '/api/v3/astrocartography';

  constructor(http: HttpHelper) {
    super(http, AstrocartographyClient.API_PREFIX);
  }

  /**
   * Calculate astrocartography lines (AC, DC, MC, IC lines for each planet).
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Planetary lines with coordinates
   */
  async getLines(
    request: AstrocartographyLinesRequest,
    config?: RequestConfig,
  ): Promise<AstrocartographyLinesResponse> {
    validateAstrocartographyLinesRequest(request);
    return this.http.post<AstrocartographyLinesRequest, AstrocartographyLinesResponse>(
      this.buildUrl('lines'),
      request,
      config,
    );
  }

  /**
   * Generate an astrocartography world map.
   *
   * @param request - Subject birth data and map options
   * @param config - Optional HTTP request configuration
   * @returns Map data or image
   */
  async generateMap(
    request: AstrocartographyMapRequest,
    config?: RequestConfig,
  ): Promise<AstrocartographyMapResponse> {
    validateAstrocartographyMapRequest(request);
    return this.http.post<AstrocartographyMapRequest, AstrocartographyMapResponse>(
      this.buildUrl('map'),
      request,
      config,
    );
  }

  /**
   * Generate a paran map showing crossing points of planetary lines.
   *
   * @param request - Subject birth data and paran options
   * @param config - Optional HTTP request configuration
   * @returns Paran map with crossing points
   */
  async generateParanMap(
    request: ParanMapRequest,
    config?: RequestConfig,
  ): Promise<ParanMapResponse> {
    validateParanMapRequest(request);
    return this.http.post<ParanMapRequest, ParanMapResponse>(
      this.buildUrl('paran-map'),
      request,
      config,
    );
  }

  /**
   * Analyze astrological influences at a specific location.
   *
   * @param request - Subject birth data and target location
   * @param config - Optional HTTP request configuration
   * @returns Location analysis with planetary influences
   */
  async analyzeLocation(
    request: LocationAnalysisRequest,
    config?: RequestConfig,
  ): Promise<LocationAnalysisResponse> {
    validateLocationAnalysisRequest(request);
    return this.http.post<LocationAnalysisRequest, LocationAnalysisResponse>(
      this.buildUrl('location-analysis'),
      request,
      config,
    );
  }

  /**
   * Compare multiple locations for a subject.
   *
   * @param request - Subject birth data and locations to compare
   * @param config - Optional HTTP request configuration
   * @returns Comparative analysis of locations
   */
  async compareLocations(
    request: CompareLocationsRequest,
    config?: RequestConfig,
  ): Promise<CompareLocationsResponse> {
    validateCompareLocationsRequest(request);
    return this.http.post<CompareLocationsRequest, CompareLocationsResponse>(
      this.buildUrl('compare-locations'),
      request,
      config,
    );
  }

  /**
   * Find geographic power zones based on planetary line intersections.
   *
   * @param request - Subject birth data and search parameters
   * @param config - Optional HTTP request configuration
   * @returns Power zones with rankings
   */
  async findPowerZones(
    request: PowerZonesRequest,
    config?: RequestConfig,
  ): Promise<PowerZonesResponse> {
    validatePowerZonesRequest(request);
    return this.http.post<PowerZonesRequest, PowerZonesResponse>(
      this.buildUrl('power-zones'),
      request,
      config,
    );
  }

  /**
   * Search for locations matching specific astrological criteria.
   *
   * @param request - Search criteria and filters
   * @param config - Optional HTTP request configuration
   * @returns Matching locations
   */
  async searchLocations(
    request: SearchLocationsRequest,
    config?: RequestConfig,
  ): Promise<SearchLocationsResponse> {
    validateSearchLocationsRequest(request);
    return this.http.post<SearchLocationsRequest, SearchLocationsResponse>(
      this.buildUrl('search-locations'),
      request,
      config,
    );
  }

  /**
   * Generate a relocation chart for a new location.
   *
   * @param request - Subject birth data and new location
   * @param config - Optional HTTP request configuration
   * @returns Relocation chart data
   */
  async generateRelocationChart(
    request: RelocationChartRequest,
    config?: RequestConfig,
  ): Promise<RelocationChartResponse> {
    validateRelocationChartRequest(request);
    return this.http.post<RelocationChartRequest, RelocationChartResponse>(
      this.buildUrl('relocation-chart'),
      request,
      config,
    );
  }

  /**
   * Get meanings and interpretations for astrocartography lines.
   *
   * @param config - Optional HTTP request configuration
   * @returns Line meanings reference
   */
  async getLineMeanings(config?: RequestConfig): Promise<LineMeaningsResponse> {
    return this.http.get<LineMeaningsResponse>(this.buildUrl('line-meanings'), config);
  }

  /**
   * Get supported astrocartography features and options.
   *
   * @param config - Optional HTTP request configuration
   * @returns Supported features list
   */
  async getSupportedFeatures(config?: RequestConfig): Promise<SupportedFeaturesResponse> {
    return this.http.get<SupportedFeaturesResponse>(this.buildUrl('supported-features'), config);
  }
}
