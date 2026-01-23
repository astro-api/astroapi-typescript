import type { RequestConfig } from '../types/config';

import {
  CompatibilityRequest,
  CompositeReportRequest,
  DirectionReportRequest,
  LunarAnalysisRequest,
  LunarReturnReportRequest,
  LunarReturnTransitRequest,
  NatalReportRequest,
  NatalTransitRequest,
  ProgressionReportRequest,
  RelationshipAnalysisRequest,
  SolarReturnReportRequest,
  SolarReturnTransitRequest,
  SynastryChartRequest,
  SynastryReportRequest,
} from '../types/requests';
import {
  CompositeReportResponse,
  DirectionReportResponse,
  LunarAnalysisResponse,
  LunarReturnReportResponse,
  LunarReturnTransitReportResponse,
  NatalReportResponse,
  NatalTransitReportResponse,
  ProgressionReportResponse,
  RelationshipScoreResponse,
  SolarReturnReportResponse,
  SolarReturnTransitReportResponse,
  SynastryReportResponse,
} from '../types/responses';
import type { HttpHelper } from '../utils/http';
import { BaseCategoryClient } from './BaseCategoryClient';
import {
  validateCompatibilityRequest,
  validateCompositeReportRequest,
  validateDirectionReportRequest,
  validateLunarAnalysisRequest,
  validateLunarReturnReportRequest,
  validateLunarReturnTransitRequest,
  validateNatalReportRequest,
  validateNatalTransitRequest,
  validateProgressionReportRequest,
  validateRelationshipAnalysisRequest,
  validateSolarReturnReportRequest,
  validateSolarReturnTransitRequest,
  validateSynastryChartRequest,
  validateSynastryReportRequest,
} from '../utils/validators';

/**
 * Client for astrological analysis and interpretation reports including natal,
 * synastry, compatibility, transit, progression, and specialized life area analyses.
 *
 * @example
 * ```typescript
 * const client = new AstrologyClient({ apiKey: 'your-api-key' });
 *
 * // Get synastry report for two people
 * const synastry = await client.analysis.getSynastryReport({
 *   subject1: { birth_data: { ... } },
 *   subject2: { birth_data: { ... } }
 * });
 * console.log(synastry.sections);
 * ```
 */
export class AnalysisClient extends BaseCategoryClient {
  private static readonly API_PREFIX = '/api/v3/analysis';

  constructor(http: HttpHelper) {
    super(http, AnalysisClient.API_PREFIX);
  }

  /**
   * Generate a comprehensive natal chart interpretation report.
   * Provides text interpretations for planetary positions, aspects, and houses.
   *
   * @param request - Subject birth data and optional report_options
   * @param config - Optional HTTP request configuration
   * @returns Report with subject info and array of interpretations
   *
   * @example
   * ```typescript
   * const report = await client.analysis.getNatalReport({
   *   subject: { birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'London', country_code: 'GB' } }
   * });
   * report.interpretations.forEach(i => console.log(i.title, i.text));
   * ```
   */
  async getNatalReport(
    request: NatalReportRequest,
    config?: RequestConfig,
  ): Promise<NatalReportResponse> {
    validateNatalReportRequest(request);
    return this.http.post<NatalReportRequest, NatalReportResponse>(
      this.buildUrl('natal-report'),
      request,
      config,
    );
  }

  /**
   * Generate a synastry (relationship compatibility) report comparing two charts.
   * Analyzes inter-aspects and provides relationship interpretations.
   *
   * @param request - Two subjects (subject1, subject2) with birth data
   * @param config - Optional HTTP request configuration
   * @returns Report with sections containing relationship interpretations
   *
   * @example
   * ```typescript
   * const synastry = await client.analysis.getSynastryReport({
   *   subject1: { birth_data: { year: 1990, month: 5, day: 11, hour: 14, minute: 30, city: 'London', country_code: 'GB' } },
   *   subject2: { birth_data: { year: 1992, month: 3, day: 27, hour: 9, minute: 0, city: 'Paris', country_code: 'FR' } }
   * });
   * console.log(synastry.report_title, synastry.sections);
   * ```
   */
  async getSynastryReport(
    request: SynastryReportRequest,
    config?: RequestConfig,
  ): Promise<SynastryReportResponse> {
    validateSynastryReportRequest(request);
    return this.http.post<SynastryReportRequest, SynastryReportResponse>(
      this.buildUrl('synastry-report'),
      request,
      config,
    );
  }

  /**
   * Generate a composite chart interpretation report.
   * Analyzes the merged relationship chart created from two birth charts.
   *
   * @param request - Two subjects (subject1, subject2) with birth data
   * @param config - Optional HTTP request configuration
   * @returns Composite report with relationship dynamics interpretations
   *
   * @example
   * ```typescript
   * const composite = await client.analysis.getCompositeReport({
   *   subject1: { birth_data: { ... } },
   *   subject2: { birth_data: { ... } }
   * });
   * ```
   */
  async getCompositeReport(
    request: CompositeReportRequest,
    config?: RequestConfig,
  ): Promise<CompositeReportResponse> {
    validateCompositeReportRequest(request);
    return this.http.post<CompositeReportRequest, CompositeReportResponse>(
      this.buildUrl('composite-report'),
      request,
      config,
    );
  }

  /**
   * Analyze compatibility between two individuals.
   * Provides detailed compatibility assessment across life areas.
   *
   * @param request - Two subjects for compatibility analysis
   * @param config - Optional HTTP request configuration
   * @returns Compatibility report with sectioned interpretations
   *
   * @example
   * ```typescript
   * const compat = await client.analysis.getCompatibilityAnalysis({
   *   subject1: { birth_data: { ... } },
   *   subject2: { birth_data: { ... } }
   * });
   * ```
   */
  async getCompatibilityAnalysis(
    request: CompatibilityRequest,
    config?: RequestConfig,
  ): Promise<SynastryReportResponse> {
    validateCompatibilityRequest(request);
    return this.http.post<CompatibilityRequest, SynastryReportResponse>(
      this.buildUrl('compatibility'),
      request,
      config,
    );
  }

  /**
   * Calculate a numeric compatibility score between two individuals.
   * Returns overall and category-specific scores.
   *
   * @param request - Two subjects (subject1, subject2) with birth data
   * @param config - Optional HTTP request configuration
   * @returns Numeric scores for overall and specific compatibility areas
   *
   * @example
   * ```typescript
   * const score = await client.analysis.getCompatibilityScore({
   *   subject1: { birth_data: { ... } },
   *   subject2: { birth_data: { ... } }
   * });
   * console.log(`Overall: ${score.overall_score}%`);
   * ```
   */
  async getCompatibilityScore(
    request: SynastryChartRequest,
    config?: RequestConfig,
  ): Promise<RelationshipScoreResponse> {
    validateSynastryChartRequest(request, 'CompatibilityScoreRequest');
    return this.http.post<SynastryChartRequest, RelationshipScoreResponse>(
      this.buildUrl('compatibility-score'),
      request,
      config,
    );
  }

  /**
   * Analyze relationship dynamics between two individuals.
   * Focuses on interaction patterns and relationship potential.
   *
   * @param request - Two subjects with birth data
   * @param config - Optional HTTP request configuration
   * @returns Relationship analysis with sectioned interpretations
   */
  async getRelationshipAnalysis(
    request: RelationshipAnalysisRequest,
    config?: RequestConfig,
  ): Promise<SynastryReportResponse> {
    validateRelationshipAnalysisRequest(request);
    return this.http.post<RelationshipAnalysisRequest, SynastryReportResponse>(
      this.buildUrl('relationship'),
      request,
      config,
    );
  }

  /**
   * Calculate a numeric relationship score between two individuals.
   *
   * @param request - Two subjects (subject1, subject2) with birth data
   * @param config - Optional HTTP request configuration
   * @returns Numeric relationship scores
   */
  async getRelationshipScore(
    request: SynastryChartRequest,
    config?: RequestConfig,
  ): Promise<RelationshipScoreResponse> {
    validateSynastryChartRequest(request, 'RelationshipScoreRequest');
    return this.http.post<SynastryChartRequest, RelationshipScoreResponse>(
      this.buildUrl('relationship-score'),
      request,
      config,
    );
  }

  /**
   * Generate a transit interpretation report for current planetary influences.
   *
   * @param request - Subject and optional date_range for transits
   * @param config - Optional HTTP request configuration
   * @returns Transit report with interpretations for active transits
   *
   * @example
   * ```typescript
   * const transits = await client.analysis.getTransitReport({
   *   subject: { birth_data: { ... } },
   *   date_range: { start: '2024-05-01', end: '2024-05-31' }
   * });
   * ```
   */
  async getTransitReport(
    request: NatalTransitRequest,
    config?: RequestConfig,
  ): Promise<NatalTransitReportResponse> {
    validateNatalTransitRequest(request);
    return this.http.post<NatalTransitRequest, NatalTransitReportResponse>(
      this.buildUrl('transit-report'),
      request,
      config,
    );
  }

  /**
   * Generate a natal transit interpretation report.
   * Analyzes transiting planets' aspects to natal positions.
   *
   * @param request - Subject and optional date_range for transits
   * @param config - Optional HTTP request configuration
   * @returns Transit report with natal aspect interpretations
   */
  async getNatalTransitReport(
    request: NatalTransitRequest,
    config?: RequestConfig,
  ): Promise<NatalTransitReportResponse> {
    validateNatalTransitRequest(request);
    return this.http.post<NatalTransitRequest, NatalTransitReportResponse>(
      this.buildUrl('natal-transit-report'),
      request,
      config,
    );
  }

  /**
   * Generate a progression interpretation report.
   * Analyzes secondary progressions and their current influences.
   *
   * @param request - Subject, target_date, and progression_type
   * @param config - Optional HTTP request configuration
   * @returns Progression report with interpretations
   */
  async getProgressionReport(
    request: ProgressionReportRequest,
    config?: RequestConfig,
  ): Promise<ProgressionReportResponse> {
    validateProgressionReportRequest(request);
    return this.http.post<ProgressionReportRequest, ProgressionReportResponse>(
      this.buildUrl('progression-report'),
      request,
      config,
    );
  }

  /**
   * Generate a direction (solar arc) interpretation report.
   *
   * @param request - Subject, target_date, direction_type, and arc_rate
   * @param config - Optional HTTP request configuration
   * @returns Direction report with interpretations
   */
  async getDirectionReport(
    request: DirectionReportRequest,
    config?: RequestConfig,
  ): Promise<DirectionReportResponse> {
    validateDirectionReportRequest(request);
    return this.http.post<DirectionReportRequest, DirectionReportResponse>(
      this.buildUrl('direction-report'),
      request,
      config,
    );
  }

  /**
   * Generate a Lunar Return interpretation report for a specific month.
   *
   * @param request - Subject and return_date
   * @param config - Optional HTTP request configuration
   * @returns Lunar Return report with monthly themes
   */
  async getLunarReturnReport(
    request: LunarReturnReportRequest,
    config?: RequestConfig,
  ): Promise<LunarReturnReportResponse> {
    validateLunarReturnReportRequest(request);
    return this.http.post<LunarReturnReportRequest, LunarReturnReportResponse>(
      this.buildUrl('lunar-return-report'),
      request,
      config,
    );
  }

  /**
   * Generate a Solar Return interpretation report for a specific year.
   * Provides yearly themes and predictions.
   *
   * @param request - Subject and return_year
   * @param config - Optional HTTP request configuration
   * @returns Solar Return report with yearly themes
   */
  async getSolarReturnReport(
    request: SolarReturnReportRequest,
    config?: RequestConfig,
  ): Promise<SolarReturnReportResponse> {
    validateSolarReturnReportRequest(request);
    return this.http.post<SolarReturnReportRequest, SolarReturnReportResponse>(
      this.buildUrl('solar-return-report'),
      request,
      config,
    );
  }

  /**
   * Generate a Lunar Return transit report with event predictions.
   *
   * @param request - Subject, return_date, date_range, and orb
   * @param config - Optional HTTP request configuration
   * @returns Lunar Return transit events with interpretations
   */
  async getLunarReturnTransitReport(
    request: LunarReturnTransitRequest,
    config?: RequestConfig,
  ): Promise<LunarReturnTransitReportResponse> {
    validateLunarReturnTransitRequest(request);
    return this.http.post<LunarReturnTransitRequest, LunarReturnTransitReportResponse>(
      this.buildUrl('lunar-return-transit-report'),
      request,
      config,
    );
  }

  /**
   * Generate a Solar Return transit report with yearly event predictions.
   *
   * @param request - Subject, return_year, date_range, and orb
   * @param config - Optional HTTP request configuration
   * @returns Solar Return transit events with interpretations
   */
  async getSolarReturnTransitReport(
    request: SolarReturnTransitRequest,
    config?: RequestConfig,
  ): Promise<SolarReturnTransitReportResponse> {
    validateSolarReturnTransitRequest(request);
    return this.http.post<SolarReturnTransitRequest, SolarReturnTransitReportResponse>(
      this.buildUrl('solar-return-transit-report'),
      request,
      config,
    );
  }

  /**
   * Generate a career-focused analysis from the natal chart.
   * Examines 10th house, MC, Saturn, and career indicators.
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Career-focused interpretations
   */
  async getCareerAnalysis(
    request: NatalReportRequest,
    config?: RequestConfig,
  ): Promise<NatalReportResponse> {
    validateNatalReportRequest(request);
    return this.http.post<NatalReportRequest, NatalReportResponse>(
      this.buildUrl('career'),
      request,
      config,
    );
  }

  /**
   * Generate a health-focused analysis from the natal chart.
   * Examines 6th house, planetary afflictions, and wellness indicators.
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Health-focused interpretations
   */
  async getHealthAnalysis(
    request: NatalReportRequest,
    config?: RequestConfig,
  ): Promise<NatalReportResponse> {
    validateNatalReportRequest(request);
    return this.http.post<NatalReportRequest, NatalReportResponse>(
      this.buildUrl('health'),
      request,
      config,
    );
  }

  /**
   * Generate a karmic analysis focusing on past life and soul lessons.
   * Examines Nodes, 12th house, Saturn, and karmic indicators.
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Karmic interpretations and soul purpose insights
   */
  async getKarmicAnalysis(
    request: NatalReportRequest,
    config?: RequestConfig,
  ): Promise<NatalReportResponse> {
    validateNatalReportRequest(request);
    return this.http.post<NatalReportRequest, NatalReportResponse>(
      this.buildUrl('karmic'),
      request,
      config,
    );
  }

  /**
   * Generate a psychological analysis from the natal chart.
   * Examines Moon, inner planets, and psychological patterns.
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Psychological profile interpretations
   */
  async getPsychologicalAnalysis(
    request: NatalReportRequest,
    config?: RequestConfig,
  ): Promise<NatalReportResponse> {
    validateNatalReportRequest(request);
    return this.http.post<NatalReportRequest, NatalReportResponse>(
      this.buildUrl('psychological'),
      request,
      config,
    );
  }

  /**
   * Generate a spiritual analysis from the natal chart.
   * Examines Neptune, 12th house, and spiritual indicators.
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Spiritual path interpretations
   */
  async getSpiritualAnalysis(
    request: NatalReportRequest,
    config?: RequestConfig,
  ): Promise<NatalReportResponse> {
    validateNatalReportRequest(request);
    return this.http.post<NatalReportRequest, NatalReportResponse>(
      this.buildUrl('spiritual'),
      request,
      config,
    );
  }

  /**
   * Generate a predictive analysis for upcoming transits and trends.
   *
   * @param request - Subject and optional date_range
   * @param config - Optional HTTP request configuration
   * @returns Predictive interpretations for upcoming influences
   */
  async getPredictiveAnalysis(
    request: NatalTransitRequest,
    config?: RequestConfig,
  ): Promise<NatalTransitReportResponse> {
    validateNatalTransitRequest(request);
    return this.http.post<NatalTransitRequest, NatalTransitReportResponse>(
      this.buildUrl('predictive'),
      request,
      config,
    );
  }

  /**
   * Generate a vocational analysis focusing on career aptitudes.
   * Examines 2nd, 6th, 10th houses and vocational indicators.
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Vocational aptitude interpretations
   */
  async getVocationalAnalysis(
    request: NatalReportRequest,
    config?: RequestConfig,
  ): Promise<NatalReportResponse> {
    validateNatalReportRequest(request);
    return this.http.post<NatalReportRequest, NatalReportResponse>(
      this.buildUrl('vocational'),
      request,
      config,
    );
  }

  /**
   * Generate a lunar-focused analysis examining Moon influences.
   * Analyzes Moon sign, phase, aspects, and emotional patterns.
   *
   * @param request - Subject with lunar analysis options
   * @param config - Optional HTTP request configuration
   * @returns Lunar-focused interpretations
   */
  async getLunarAnalysis(
    request: LunarAnalysisRequest,
    config?: RequestConfig,
  ): Promise<LunarAnalysisResponse> {
    validateLunarAnalysisRequest(request);
    return this.http.post<LunarAnalysisRequest, LunarAnalysisResponse>(
      this.buildUrl('lunar-analysis'),
      request,
      config,
    );
  }

  /**
   * Generate a relocation analysis for different geographic locations.
   * Examines how chart placements change at different locations.
   *
   * @param request - Subject birth data (potentially with relocation info)
   * @param config - Optional HTTP request configuration
   * @returns Relocation-focused interpretations
   */
  async getRelocationAnalysis(
    request: NatalReportRequest,
    config?: RequestConfig,
  ): Promise<NatalReportResponse> {
    validateNatalReportRequest(request);
    return this.http.post<NatalReportRequest, NatalReportResponse>(
      this.buildUrl('relocation'),
      request,
      config,
    );
  }
}
