import type { RequestConfig } from '../types/config';

import {
  BirthCardFlexibleRequest,
  DailyCardParams,
  DrawCardsRequest,
  ElementalDignitiesRequest,
  OptimalTimesRequest,
  QuintessenceRequest,
  TarotCardSearchParams,
  TarotGlossaryParams,
  TarotNatalReportRequest,
  TarotReportRequest,
  TarotTransitReportRequest,
  TimingAnalysisRequest,
  TreeOfLifeRequest,
} from '../types/requests';
import {
  BirthCardResponse,
  ElementalDignitiesResponse,
  OptimalTimesResponse,
  QuintessenceResponse,
  TarotCardDetailResponse,
  TarotCardSearchResponse,
  TarotDailyCardResponse,
  TarotDrawResponse,
  TarotGlossaryResponse,
  TarotNatalReportResponse,
  TarotReportResponse,
  TarotSynastryReportResponse,
  TarotTransitReportResponse,
  TimingAnalysisResponse,
  TreeOfLifeResponse,
} from '../types/responses';
import type { HttpHelper } from '../utils/http';
import {
  validateBirthCardFlexibleRequest,
  validateDailyCardParams,
  validateDrawCardsRequest,
  validateElementalDignitiesRequest,
  validateOptimalTimesRequest,
  validateQuintessenceRequest,
  validateTarotCardId,
  validateTarotCardSearchParams,
  validateTarotGlossaryParams,
  validateTarotNatalReportRequest,
  validateTarotReportRequest,
  validateTarotSynastryReportRequest,
  validateTarotTransitReportRequest,
  validateTimingAnalysisRequest,
  validateTreeOfLifeRequest,
} from '../utils/validators';
import { BaseCategoryClient } from './BaseCategoryClient';

const mergeConfigWithParams = <T extends object>(
  config: RequestConfig | undefined,
  params?: T | null,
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
 * Client for tarot card readings, spreads, and astrological tarot analysis
 * including daily cards, Celtic Cross, Tree of Life, birth cards, and timing.
 *
 * @example
 * ```typescript
 * const client = new AstrologyClient({ apiKey: 'your-api-key' });
 *
 * // Draw cards for a reading
 * const draw = await client.tarot.drawCards({ count: 3, spread_type: 'three_card' });
 *
 * // Get daily tarot card
 * const daily = await client.tarot.getDailyCard({ date: '2024-05-11' });
 *
 * // Calculate birth cards
 * const birthCards = await client.tarot.calculateBirthCards({ date: '1990-05-11' });
 * ```
 */
export class TarotClient extends BaseCategoryClient {
  private static readonly API_PREFIX = '/api/v3/tarot';

  constructor(http: HttpHelper) {
    super(http, TarotClient.API_PREFIX);
  }

  /**
   * Get tarot cards glossary (all 78 cards with meanings).
   *
   * @param params - Optional filters (suit, type)
   * @param config - Optional HTTP request configuration
   * @returns Card glossary data
   */
  async getCardsGlossary(
    params?: TarotGlossaryParams,
    config?: RequestConfig,
  ): Promise<TarotGlossaryResponse> {
    const validated = validateTarotGlossaryParams(params);
    const requestConfig = mergeConfigWithParams(config, validated ?? undefined);
    return this.http.get<TarotGlossaryResponse>(this.buildUrl('glossary', 'cards'), requestConfig);
  }

  /**
   * Get available tarot spreads glossary.
   *
   * @param config - Optional HTTP request configuration
   * @returns Spread descriptions and positions
   */
  async getSpreadsGlossary(config?: RequestConfig): Promise<TarotGlossaryResponse> {
    return this.http.get<TarotGlossaryResponse>(this.buildUrl('glossary', 'spreads'), config);
  }

  /**
   * Get detailed information about a specific tarot card.
   *
   * @param cardId - Card identifier (e.g., 'the-fool', 'ace-of-cups')
   * @param config - Optional HTTP request configuration
   * @returns Full card details with meanings
   */
  async getCardDetails(cardId: string, config?: RequestConfig): Promise<TarotCardDetailResponse> {
    const normalizedId = validateTarotCardId(cardId, 'cardId');
    return this.http.get<TarotCardDetailResponse>(
      this.buildUrl('glossary', 'cards', encodeURIComponent(normalizedId)),
      config,
    );
  }

  /**
   * Draw random tarot cards for a reading.
   *
   * @param request - Number of cards and spread type
   * @param config - Optional HTTP request configuration
   * @returns Drawn cards with positions
   */
  async drawCards(request: DrawCardsRequest, config?: RequestConfig): Promise<TarotDrawResponse> {
    validateDrawCardsRequest(request);
    return this.http.post<DrawCardsRequest, TarotDrawResponse>(
      this.buildUrl('cards', 'draw'),
      request,
      config,
    );
  }

  /**
   * Search tarot cards by keywords or attributes.
   *
   * @param params - Search criteria
   * @param config - Optional HTTP request configuration
   * @returns Matching cards
   */
  async searchCards(
    params?: TarotCardSearchParams,
    config?: RequestConfig,
  ): Promise<TarotCardSearchResponse> {
    const validated = validateTarotCardSearchParams(params);
    const requestConfig = mergeConfigWithParams(config, validated ?? undefined);
    return this.http.get<TarotCardSearchResponse>(this.buildUrl('cards', 'search'), requestConfig);
  }

  /**
   * Get daily tarot card for a specific date.
   *
   * @param params - Date for daily card
   * @param config - Optional HTTP request configuration
   * @returns Daily card with interpretation
   */
  async getDailyCard(params: DailyCardParams, config?: RequestConfig): Promise<TarotDailyCardResponse> {
    const validated = validateDailyCardParams(params);
    const requestConfig = mergeConfigWithParams(config, validated);
    return this.http.get<TarotDailyCardResponse>(this.buildUrl('reports', 'daily'), requestConfig);
  }

  /**
   * Generate a single-card reading report.
   *
   * @param request - Reading request with question
   * @param config - Optional HTTP request configuration
   * @returns Single card interpretation
   */
  async generateSingleReport(
    request: TarotReportRequest,
    config?: RequestConfig,
  ): Promise<TarotReportResponse> {
    validateTarotReportRequest(request, 'single');
    return this.http.post<TarotReportRequest, TarotReportResponse>(
      this.buildUrl('reports', 'single'),
      request,
      config,
    );
  }

  /**
   * Generate a three-card (past/present/future) reading report.
   *
   * @param request - Reading request with question
   * @param config - Optional HTTP request configuration
   * @returns Three card spread interpretation
   */
  async generateThreeCardReport(
    request: TarotReportRequest,
    config?: RequestConfig,
  ): Promise<TarotReportResponse> {
    validateTarotReportRequest(request, 'three_card');
    return this.http.post<TarotReportRequest, TarotReportResponse>(
      this.buildUrl('reports', 'three-card'),
      request,
      config,
    );
  }

  /**
   * Generate a Celtic Cross (10-card) reading report.
   *
   * @param request - Reading request with question
   * @param config - Optional HTTP request configuration
   * @returns Celtic Cross interpretation
   */
  async generateCelticCrossReport(
    request: TarotReportRequest,
    config?: RequestConfig,
  ): Promise<TarotReportResponse> {
    validateTarotReportRequest(request, 'celtic_cross');
    return this.http.post<TarotReportRequest, TarotReportResponse>(
      this.buildUrl('reports', 'celtic-cross'),
      request,
      config,
    );
  }

  /**
   * Generate a synastry (relationship) tarot reading.
   *
   * @param request - Reading request for two people
   * @param config - Optional HTTP request configuration
   * @returns Relationship tarot interpretation
   */
  async generateSynastryReport(
    request: TarotReportRequest,
    config?: RequestConfig,
  ): Promise<TarotSynastryReportResponse> {
    validateTarotSynastryReportRequest(request);
    return this.http.post<TarotReportRequest, TarotSynastryReportResponse>(
      this.buildUrl('reports', 'synastry'),
      request,
      config,
    );
  }

  /**
   * Generate a 12-house tarot reading report.
   *
   * @param request - Reading request
   * @param config - Optional HTTP request configuration
   * @returns Houses spread interpretation
   */
  async generateHousesReport(
    request: TarotReportRequest,
    config?: RequestConfig,
  ): Promise<TarotReportResponse> {
    validateTarotReportRequest(request, 'houses');
    return this.http.post<TarotReportRequest, TarotReportResponse>(
      this.buildUrl('reports', 'houses'),
      request,
      config,
    );
  }

  /**
   * Generate a Tree of Life (Kabbalah) tarot reading.
   *
   * @param request - Reading request
   * @param config - Optional HTTP request configuration
   * @returns Tree of Life interpretation
   */
  async generateTreeOfLifeReport(
    request: TreeOfLifeRequest,
    config?: RequestConfig,
  ): Promise<TreeOfLifeResponse> {
    validateTreeOfLifeRequest(request);
    return this.http.post<TreeOfLifeRequest, TreeOfLifeResponse>(
      this.buildUrl('reports', 'tree-of-life'),
      request,
      config,
    );
  }

  /**
   * Calculate quintessence (synthesis) card from other cards.
   *
   * @param request - Cards to calculate quintessence from
   * @param config - Optional HTTP request configuration
   * @returns Quintessence card result
   */
  async calculateQuintessence(
    request: QuintessenceRequest,
    config?: RequestConfig,
  ): Promise<QuintessenceResponse> {
    validateQuintessenceRequest(request);
    return this.http.post<QuintessenceRequest, QuintessenceResponse>(
      this.buildUrl('analysis', 'quintessence'),
      request,
      config,
    );
  }

  /**
   * Calculate tarot birth cards from birth date.
   *
   * @param request - Birth date
   * @param config - Optional HTTP request configuration
   * @returns Birth cards (personality and soul cards)
   */
  async calculateBirthCards(
    request: BirthCardFlexibleRequest,
    config?: RequestConfig,
  ): Promise<BirthCardResponse> {
    validateBirthCardFlexibleRequest(request);
    return this.http.post<BirthCardFlexibleRequest, BirthCardResponse>(
      this.buildUrl('analysis', 'birth-cards'),
      request,
      config,
    );
  }

  /**
   * Calculate elemental dignities between cards.
   *
   * @param request - Cards to analyze
   * @param config - Optional HTTP request configuration
   * @returns Elemental dignity analysis
   */
  async calculateElementalDignities(
    request: ElementalDignitiesRequest,
    config?: RequestConfig,
  ): Promise<ElementalDignitiesResponse> {
    validateElementalDignitiesRequest(request);
    return this.http.post<ElementalDignitiesRequest, ElementalDignitiesResponse>(
      this.buildUrl('analysis', 'dignities'),
      request,
      config,
    );
  }

  /**
   * Analyze timing implications of tarot cards.
   *
   * @param request - Cards and timing context
   * @param config - Optional HTTP request configuration
   * @returns Timing analysis
   */
  async analyzeTiming(
    request: TimingAnalysisRequest,
    config?: RequestConfig,
  ): Promise<TimingAnalysisResponse> {
    validateTimingAnalysisRequest(request);
    return this.http.post<TimingAnalysisRequest, TimingAnalysisResponse>(
      this.buildUrl('analysis', 'timing'),
      request,
      config,
    );
  }

  /**
   * Calculate optimal times based on tarot and astrology.
   *
   * @param request - Activity and date range
   * @param config - Optional HTTP request configuration
   * @returns Optimal timing windows
   */
  async calculateOptimalTimes(
    request: OptimalTimesRequest,
    config?: RequestConfig,
  ): Promise<OptimalTimesResponse> {
    validateOptimalTimesRequest(request);
    return this.http.post<OptimalTimesRequest, OptimalTimesResponse>(
      this.buildUrl('analysis', 'optimal-times'),
      request,
      config,
    );
  }

  /**
   * Generate a tarot transit report combining astrology and tarot.
   *
   * @param request - Subject and transit date
   * @param config - Optional HTTP request configuration
   * @returns Tarot transit interpretation
   */
  async generateTransitReport(
    request: TarotTransitReportRequest,
    config?: RequestConfig,
  ): Promise<TarotTransitReportResponse> {
    validateTarotTransitReportRequest(request);
    return this.http.post<TarotTransitReportRequest, TarotTransitReportResponse>(
      this.buildUrl('analysis', 'transit-report'),
      request,
      config,
    );
  }

  /**
   * Generate a tarot natal report based on birth chart.
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Tarot natal interpretation
   */
  async generateNatalReport(
    request: TarotNatalReportRequest,
    config?: RequestConfig,
  ): Promise<TarotNatalReportResponse> {
    validateTarotNatalReportRequest(request);
    return this.http.post<TarotNatalReportRequest, TarotNatalReportResponse>(
      this.buildUrl('analysis', 'natal-report'),
      request,
      config,
    );
  }
}

