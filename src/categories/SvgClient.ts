import type { RequestConfig } from '../types/config';

import type {
  CompositeChartSVGRequest,
  NatalChartSVGRequest,
  SynastryChartSVGRequest,
  TransitChartSVGRequest,
} from '../types/requests';
import type { SvgString } from '../types/responses';
import type { HttpHelper } from '../utils/http';
import {
  validateCompositeChartSvgRequest,
  validateNatalChartSvgRequest,
  validateSynastryChartSvgRequest,
  validateTransitChartSvgRequest,
} from '../utils/validators';
import { BaseCategoryClient } from './BaseCategoryClient';

/**
 * Client for generating SVG chart images including natal, synastry, composite, and transit charts.
 *
 * @example
 * ```typescript
 * const client = new AstrologyClient({ apiKey: 'your-api-key' });
 *
 * // Generate natal chart SVG
 * const svg = await client.svg.getNatalChartSvg({
 *   subject: { birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'London', country_code: 'GB' } }
 * });
 * // svg is a string containing SVG markup
 * ```
 */
export class SvgClient extends BaseCategoryClient {
  private static readonly API_PREFIX = '/api/v3/svg';

  constructor(http: HttpHelper) {
    super(http, SvgClient.API_PREFIX);
  }

  private ensureSvgResponseConfig(config?: RequestConfig): RequestConfig {
    if (!config) {
      return { responseType: 'text' };
    }

    if (config.responseType) {
      return config;
    }

    return { ...config, responseType: 'text' };
  }

  /**
   * Generate an SVG image of a natal (birth) chart.
   *
   * @param request - Subject birth data and optional styling options
   * @param config - Optional HTTP request configuration
   * @returns SVG markup string
   *
   * @example
   * ```typescript
   * const svg = await client.svg.getNatalChartSvg({
   *   subject: { birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'London', country_code: 'GB' } }
   * });
   * document.getElementById('chart').innerHTML = svg;
   * ```
   */
  async getNatalChartSvg(
    request: NatalChartSVGRequest,
    config?: RequestConfig,
  ): Promise<SvgString> {
    validateNatalChartSvgRequest(request);
    const requestConfig = this.ensureSvgResponseConfig(config);
    return this.http.post<NatalChartSVGRequest, SvgString>(
      this.buildUrl('natal'),
      request,
      requestConfig,
    );
  }

  /**
   * Generate an SVG image of a synastry (relationship) bi-wheel chart.
   *
   * @param request - Two subjects' birth data and optional styling options
   * @param config - Optional HTTP request configuration
   * @returns SVG markup string
   */
  async getSynastryChartSvg(
    request: SynastryChartSVGRequest,
    config?: RequestConfig,
  ): Promise<SvgString> {
    validateSynastryChartSvgRequest(request);
    const requestConfig = this.ensureSvgResponseConfig(config);
    return this.http.post<SynastryChartSVGRequest, SvgString>(
      this.buildUrl('synastry'),
      request,
      requestConfig,
    );
  }

  /**
   * Generate an SVG image of a composite (relationship) chart.
   *
   * @param request - Two subjects' birth data and optional styling options
   * @param config - Optional HTTP request configuration
   * @returns SVG markup string
   */
  async getCompositeChartSvg(
    request: CompositeChartSVGRequest,
    config?: RequestConfig,
  ): Promise<SvgString> {
    validateCompositeChartSvgRequest(request);
    const requestConfig = this.ensureSvgResponseConfig(config);
    return this.http.post<CompositeChartSVGRequest, SvgString>(
      this.buildUrl('composite'),
      request,
      requestConfig,
    );
  }

  /**
   * Generate an SVG image of a transit chart (natal + current transits).
   *
   * @param request - Natal subject and transit datetime, plus optional styling
   * @param config - Optional HTTP request configuration
   * @returns SVG markup string
   */
  async getTransitChartSvg(
    request: TransitChartSVGRequest,
    config?: RequestConfig,
  ): Promise<SvgString> {
    validateTransitChartSvgRequest(request);
    const requestConfig = this.ensureSvgResponseConfig(config);
    return this.http.post<TransitChartSVGRequest, SvgString>(
      this.buildUrl('transit'),
      request,
      requestConfig,
    );
  }
}

