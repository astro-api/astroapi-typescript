import type { RequestConfig } from '../types/config';

import {
  BradleySiderographRequest,
  BusinessMultipleRequest,
  BusinessSingleRequest,
  BusinessTimingRequest,
  CompatibilityRequest,
  CryptoTimingRequest,
  ForexTimingRequest,
  GannAnalysisRequest,
  MarketTimingRequest,
  MultipleSubjectsRequest,
  PersonalTradingRequest,
  PetCompatibilityRequest,
  PetMultiSubjectRequest,
  PetSingleSubjectRequest,
  SingleSubjectRequest,
} from '../types/requests';
import {
  BradleySiderographResponse,
  BusinessInsightsResponse,
  CryptoTimingResponse,
  ForexTimingResponse,
  GannAnalysisResponse,
  InsightsResponse,
  MarketTimingResponse,
  MultiPetDynamicsResponse,
  PersonalTradingResponse,
  PetCompatibilityResponse,
  PetHealthSensitivitiesResponse,
  PetPersonalityResponse,
  PetTrainingWindowsResponse,
} from '../types/responses';
import type { HttpHelper } from '../utils/http';
import {
  validateBradleySiderographRequest,
  validateBusinessMultipleRequest,
  validateBusinessSingleRequest,
  validateBusinessTimingRequest,
  validateCompatibilityRequest,
  validateCryptoTimingRequest,
  validateForexTimingRequest,
  validateGannAnalysisRequest,
  validateMarketTimingRequest,
  validateMultipleSubjectsRequest,
  validatePersonalTradingRequest,
  validatePetCompatibilityRequest,
  validatePetMultiSubjectRequest,
  validatePetSingleSubjectRequest,
  validateSingleSubjectRequest,
} from '../utils/validators';
import { BaseCategoryClient } from './BaseCategoryClient';

/**
 * Client for specialized astrological insights including relationship compatibility,
 * pet astrology, wellness guidance, financial timing, and business analysis.
 *
 * Access sub-clients via properties: relationship, pet, wellness, financial, business.
 *
 * @example
 * ```typescript
 * const client = new AstrologyClient({ apiKey: 'your-api-key' });
 *
 * // Relationship insights
 * const compat = await client.insights.relationship.getCompatibility({
 *   subject1: { birth_data: { ... } },
 *   subject2: { birth_data: { ... } }
 * });
 *
 * // Pet astrology
 * const pet = await client.insights.pet.getPersonality({ pet: { birth_data: { ... } } });
 *
 * // Financial timing
 * const timing = await client.insights.financial.getMarketTiming({ date_range: { ... } });
 * ```
 */
export class InsightsClient extends BaseCategoryClient {
  private static readonly API_PREFIX = '/api/v3/insights';

  /** Relationship compatibility, love languages, timing insights */
  readonly relationship: RelationshipInsightsClient;
  /** Pet personality, compatibility, training, and health insights */
  readonly pet: PetInsightsClient;
  /** Body mapping, biorhythms, energy patterns, wellness timing */
  readonly wellness: WellnessInsightsClient;
  /** Market timing, Gann analysis, crypto/forex timing */
  readonly financial: FinancialInsightsClient;
  /** Team dynamics, hiring, leadership, business timing */
  readonly business: BusinessInsightsClient;

  constructor(http: HttpHelper) {
    super(http, InsightsClient.API_PREFIX);
    this.relationship = new RelationshipInsightsClient(http);
    this.pet = new PetInsightsClient(http);
    this.wellness = new WellnessInsightsClient(http);
    this.financial = new FinancialInsightsClient(http);
    this.business = new BusinessInsightsClient(http);
  }

  /**
   * Discover available insights endpoints and capabilities.
   *
   * @param config - Optional HTTP request configuration
   * @returns Available insights categories and endpoints
   */
  async discover(config?: RequestConfig): Promise<InsightsResponse> {
    return this.http.get<InsightsResponse>(this.buildUrl(), config);
  }
}

/** Sub-client for relationship astrology insights */
class RelationshipInsightsClient extends BaseCategoryClient {
  private static readonly API_PREFIX = '/api/v3/insights/relationship';

  constructor(http: HttpHelper) {
    super(http, RelationshipInsightsClient.API_PREFIX);
  }

  /**
   * Analyze relationship compatibility between two individuals.
   *
   * @param request - Two subjects with birth data
   * @param config - Optional HTTP request configuration
   * @returns Detailed compatibility analysis
   */
  async getCompatibility(
    request: CompatibilityRequest,
    config?: RequestConfig,
  ): Promise<InsightsResponse> {
    validateCompatibilityRequest(request, 'RelationshipCompatibilityRequest');
    return this.http.post<CompatibilityRequest, InsightsResponse>(
      this.buildUrl('compatibility'),
      request,
      config,
    );
  }

  /**
   * Calculate numeric compatibility score between two individuals.
   *
   * @param request - Two subjects with birth data
   * @param config - Optional HTTP request configuration
   * @returns Numeric compatibility scores
   */
  async getCompatibilityScore(
    request: MultipleSubjectsRequest,
    config?: RequestConfig,
  ): Promise<InsightsResponse> {
    validateMultipleSubjectsRequest(request, 'RelationshipCompatibilityScoreRequest', 2, 2);
    return this.http.post<MultipleSubjectsRequest, InsightsResponse>(
      this.buildUrl('compatibility-score'),
      request,
      config,
    );
  }

  /**
   * Analyze love languages based on birth chart.
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Love language analysis
   */
  async getLoveLanguages(
    request: SingleSubjectRequest,
    config?: RequestConfig,
  ): Promise<InsightsResponse> {
    validateSingleSubjectRequest(request, 'RelationshipLoveLanguagesRequest');
    return this.http.post<SingleSubjectRequest, InsightsResponse>(
      this.buildUrl('love-languages'),
      request,
      config,
    );
  }

  /**
   * Generate Davison relationship chart report.
   * Creates a midpoint chart representing the relationship entity.
   *
   * @param request - Two subjects with birth data
   * @param config - Optional HTTP request configuration
   * @returns Davison chart analysis
   */
  async getDavisonReport(
    request: MultipleSubjectsRequest,
    config?: RequestConfig,
  ): Promise<InsightsResponse> {
    validateMultipleSubjectsRequest(request, 'RelationshipDavisonRequest', 2, 2);
    return this.http.post<MultipleSubjectsRequest, InsightsResponse>(
      this.buildUrl('davison'),
      request,
      config,
    );
  }

  /**
   * Analyze optimal timing for relationship events.
   *
   * @param request - Two subjects with birth data
   * @param config - Optional HTTP request configuration
   * @returns Relationship timing insights
   */
  async getTiming(
    request: CompatibilityRequest,
    config?: RequestConfig,
  ): Promise<InsightsResponse> {
    validateCompatibilityRequest(request, 'RelationshipTimingRequest');
    return this.http.post<CompatibilityRequest, InsightsResponse>(
      this.buildUrl('timing'),
      request,
      config,
    );
  }

  /**
   * Identify potential relationship red flags in a birth chart.
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Red flag analysis
   */
  async getRedFlags(
    request: SingleSubjectRequest,
    config?: RequestConfig,
  ): Promise<InsightsResponse> {
    validateSingleSubjectRequest(request, 'RelationshipRedFlagsRequest');
    return this.http.post<SingleSubjectRequest, InsightsResponse>(
      this.buildUrl('red-flags'),
      request,
      config,
    );
  }
}

/** Sub-client for pet astrology insights */
class PetInsightsClient extends BaseCategoryClient {
  private static readonly API_PREFIX = '/api/v3/insights/pet';

  constructor(http: HttpHelper) {
    super(http, PetInsightsClient.API_PREFIX);
  }

  /**
   * Analyze a pet's personality based on birth chart.
   *
   * @param request - Pet birth data
   * @param config - Optional HTTP request configuration
   * @returns Pet personality profile
   */
  async getPersonality(
    request: PetSingleSubjectRequest,
    config?: RequestConfig,
  ): Promise<PetPersonalityResponse> {
    validatePetSingleSubjectRequest(request, 'PetPersonalityRequest');
    return this.http.post<PetSingleSubjectRequest, PetPersonalityResponse>(
      this.buildUrl('personality'),
      request,
      config,
    );
  }

  /**
   * Analyze compatibility between a pet and owner (or two pets).
   *
   * @param request - Pet and owner/pet birth data
   * @param config - Optional HTTP request configuration
   * @returns Pet compatibility analysis
   */
  async getCompatibility(
    request: PetCompatibilityRequest,
    config?: RequestConfig,
  ): Promise<PetCompatibilityResponse> {
    validatePetCompatibilityRequest(request);
    return this.http.post<PetCompatibilityRequest, PetCompatibilityResponse>(
      this.buildUrl('compatibility'),
      request,
      config,
    );
  }

  /**
   * Identify optimal training windows for a pet.
   *
   * @param request - Pet birth data
   * @param config - Optional HTTP request configuration
   * @returns Training timing recommendations
   */
  async getTrainingWindows(
    request: PetSingleSubjectRequest,
    config?: RequestConfig,
  ): Promise<PetTrainingWindowsResponse> {
    validatePetSingleSubjectRequest(request, 'PetTrainingWindowsRequest');
    return this.http.post<PetSingleSubjectRequest, PetTrainingWindowsResponse>(
      this.buildUrl('training-windows'),
      request,
      config,
    );
  }

  /**
   * Analyze potential health sensitivities for a pet.
   *
   * @param request - Pet birth data
   * @param config - Optional HTTP request configuration
   * @returns Health sensitivity indicators
   */
  async getHealthSensitivities(
    request: PetSingleSubjectRequest,
    config?: RequestConfig,
  ): Promise<PetHealthSensitivitiesResponse> {
    validatePetSingleSubjectRequest(request, 'PetHealthSensitivitiesRequest');
    return this.http.post<PetSingleSubjectRequest, PetHealthSensitivitiesResponse>(
      this.buildUrl('health-sensitivities'),
      request,
      config,
    );
  }

  /**
   * Analyze dynamics between multiple pets in a household.
   *
   * @param request - Multiple pets' birth data
   * @param config - Optional HTTP request configuration
   * @returns Multi-pet dynamics analysis
   */
  async getMultiPetDynamics(
    request: PetMultiSubjectRequest,
    config?: RequestConfig,
  ): Promise<MultiPetDynamicsResponse> {
    validatePetMultiSubjectRequest(request);
    return this.http.post<PetMultiSubjectRequest, MultiPetDynamicsResponse>(
      this.buildUrl('multi-pet-dynamics'),
      request,
      config,
    );
  }
}

/** Sub-client for wellness and health astrology insights */
class WellnessInsightsClient extends BaseCategoryClient {
  private static readonly API_PREFIX = '/api/v3/insights/wellness';

  constructor(http: HttpHelper) {
    super(http, WellnessInsightsClient.API_PREFIX);
  }

  /**
   * Map body areas to zodiac signs and planetary rulerships.
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Body mapping analysis
   */
  async getBodyMapping(
    request: SingleSubjectRequest,
    config?: RequestConfig,
  ): Promise<InsightsResponse> {
    validateSingleSubjectRequest(request, 'WellnessBodyMappingRequest');
    return this.http.post<SingleSubjectRequest, InsightsResponse>(
      this.buildUrl('body-mapping'),
      request,
      config,
    );
  }

  /**
   * Calculate biorhythm cycles (physical, emotional, intellectual).
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Biorhythm cycle analysis
   */
  async getBiorhythms(
    request: SingleSubjectRequest,
    config?: RequestConfig,
  ): Promise<InsightsResponse> {
    validateSingleSubjectRequest(request, 'WellnessBiorhythmsRequest');
    return this.http.post<SingleSubjectRequest, InsightsResponse>(
      this.buildUrl('biorhythms'),
      request,
      config,
    );
  }

  /**
   * Identify optimal timing for wellness activities.
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Wellness timing recommendations
   */
  async getWellnessTiming(
    request: SingleSubjectRequest,
    config?: RequestConfig,
  ): Promise<InsightsResponse> {
    validateSingleSubjectRequest(request, 'WellnessTimingRequest');
    return this.http.post<SingleSubjectRequest, InsightsResponse>(
      this.buildUrl('wellness-timing'),
      request,
      config,
    );
  }

  /**
   * Analyze personal energy patterns based on birth chart.
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Energy pattern analysis
   */
  async getEnergyPatterns(
    request: SingleSubjectRequest,
    config?: RequestConfig,
  ): Promise<InsightsResponse> {
    validateSingleSubjectRequest(request, 'WellnessEnergyPatternsRequest');
    return this.http.post<SingleSubjectRequest, InsightsResponse>(
      this.buildUrl('energy-patterns'),
      request,
      config,
    );
  }

  /**
   * Calculate overall wellness score based on current transits.
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Wellness score analysis
   */
  async getWellnessScore(
    request: SingleSubjectRequest,
    config?: RequestConfig,
  ): Promise<InsightsResponse> {
    validateSingleSubjectRequest(request, 'WellnessScoreRequest');
    return this.http.post<SingleSubjectRequest, InsightsResponse>(
      this.buildUrl('wellness-score'),
      request,
      config,
    );
  }

  /**
   * Analyze lunar influences on wellness and self-care.
   *
   * @param request - Subject birth data
   * @param config - Optional HTTP request configuration
   * @returns Moon wellness analysis
   */
  async getMoonWellness(
    request: SingleSubjectRequest,
    config?: RequestConfig,
  ): Promise<InsightsResponse> {
    validateSingleSubjectRequest(request, 'MoonWellnessRequest');
    return this.http.post<SingleSubjectRequest, InsightsResponse>(
      this.buildUrl('moon-wellness'),
      request,
      config,
    );
  }
}

/** Sub-client for financial astrology insights */
class FinancialInsightsClient extends BaseCategoryClient {
  private static readonly API_PREFIX = '/api/v3/insights/financial';

  constructor(http: HttpHelper) {
    super(http, FinancialInsightsClient.API_PREFIX);
  }

  /**
   * Analyze market timing based on planetary aspects.
   *
   * @param request - Date range and market parameters
   * @param config - Optional HTTP request configuration
   * @returns Market timing analysis
   */
  async getMarketTiming(
    request: MarketTimingRequest,
    config?: RequestConfig,
  ): Promise<MarketTimingResponse> {
    validateMarketTimingRequest(request);
    return this.http.post<MarketTimingRequest, MarketTimingResponse>(
      this.buildUrl('market-timing'),
      request,
      config,
    );
  }

  /**
   * Analyze personal trading aptitude and timing.
   *
   * @param request - Subject birth data and trading parameters
   * @param config - Optional HTTP request configuration
   * @returns Personal trading analysis
   */
  async analyzePersonalTrading(
    request: PersonalTradingRequest,
    config?: RequestConfig,
  ): Promise<PersonalTradingResponse> {
    validatePersonalTradingRequest(request);
    return this.http.post<PersonalTradingRequest, PersonalTradingResponse>(
      this.buildUrl('personal-trading'),
      request,
      config,
    );
  }

  /**
   * Generate W.D. Gann-style financial analysis.
   *
   * @param request - Gann analysis parameters
   * @param config - Optional HTTP request configuration
   * @returns Gann analysis results
   */
  async getGannAnalysis(
    request: GannAnalysisRequest,
    config?: RequestConfig,
  ): Promise<GannAnalysisResponse> {
    validateGannAnalysisRequest(request);
    return this.http.post<GannAnalysisRequest, GannAnalysisResponse>(
      this.buildUrl('gann-analysis'),
      request,
      config,
    );
  }

  /**
   * Generate Bradley Siderograph for market sentiment.
   *
   * @param request - Date range for siderograph
   * @param config - Optional HTTP request configuration
   * @returns Bradley Siderograph data
   */
  async getBradleySiderograph(
    request: BradleySiderographRequest,
    config?: RequestConfig,
  ): Promise<BradleySiderographResponse> {
    validateBradleySiderographRequest(request);
    return this.http.post<BradleySiderographRequest, BradleySiderographResponse>(
      this.buildUrl('bradley-siderograph'),
      request,
      config,
    );
  }

  /**
   * Analyze cryptocurrency market timing.
   *
   * @param request - Crypto timing parameters
   * @param config - Optional HTTP request configuration
   * @returns Crypto timing analysis
   */
  async getCryptoTiming(
    request: CryptoTimingRequest,
    config?: RequestConfig,
  ): Promise<CryptoTimingResponse> {
    validateCryptoTimingRequest(request);
    return this.http.post<CryptoTimingRequest, CryptoTimingResponse>(
      this.buildUrl('crypto-timing'),
      request,
      config,
    );
  }

  /**
   * Analyze forex market timing.
   *
   * @param request - Forex timing parameters
   * @param config - Optional HTTP request configuration
   * @returns Forex timing analysis
   */
  async getForexTiming(
    request: ForexTimingRequest,
    config?: RequestConfig,
  ): Promise<ForexTimingResponse> {
    validateForexTimingRequest(request);
    return this.http.post<ForexTimingRequest, ForexTimingResponse>(
      this.buildUrl('forex-timing'),
      request,
      config,
    );
  }
}

/** Sub-client for business astrology insights */
class BusinessInsightsClient extends BaseCategoryClient {
  private static readonly API_PREFIX = '/api/v3/insights/business';

  constructor(http: HttpHelper) {
    super(http, BusinessInsightsClient.API_PREFIX);
  }

  /**
   * Analyze team dynamics between multiple team members.
   *
   * @param request - Multiple team members' birth data
   * @param config - Optional HTTP request configuration
   * @returns Team dynamics analysis
   */
  async getTeamDynamics(
    request: BusinessMultipleRequest,
    config?: RequestConfig,
  ): Promise<BusinessInsightsResponse> {
    validateBusinessMultipleRequest(request, 'BusinessTeamDynamicsRequest', 2);
    return this.http.post<BusinessMultipleRequest, BusinessInsightsResponse>(
      this.buildUrl('team-dynamics'),
      request,
      config,
    );
  }

  /**
   * Analyze hiring compatibility between candidate and team.
   *
   * @param request - Candidate and team members' birth data
   * @param config - Optional HTTP request configuration
   * @returns Hiring compatibility analysis
   */
  async getHiringCompatibility(
    request: BusinessMultipleRequest,
    config?: RequestConfig,
  ): Promise<BusinessInsightsResponse> {
    validateBusinessMultipleRequest(request, 'BusinessHiringCompatibilityRequest', 2);
    return this.http.post<BusinessMultipleRequest, BusinessInsightsResponse>(
      this.buildUrl('hiring-compatibility'),
      request,
      config,
    );
  }

  /**
   * Analyze leadership style based on birth chart.
   *
   * @param request - Leader birth data
   * @param config - Optional HTTP request configuration
   * @returns Leadership style analysis
   */
  async getLeadershipStyle(
    request: BusinessSingleRequest,
    config?: RequestConfig,
  ): Promise<BusinessInsightsResponse> {
    validateBusinessSingleRequest(request, 'BusinessLeadershipStyleRequest');
    return this.http.post<BusinessSingleRequest, BusinessInsightsResponse>(
      this.buildUrl('leadership-style'),
      request,
      config,
    );
  }

  /**
   * Analyze optimal timing for business decisions.
   *
   * @param request - Business timing parameters
   * @param config - Optional HTTP request configuration
   * @returns Business timing analysis
   */
  async getBusinessTiming(
    request: BusinessTimingRequest,
    config?: RequestConfig,
  ): Promise<BusinessInsightsResponse> {
    validateBusinessTimingRequest(request);
    return this.http.post<BusinessTimingRequest, BusinessInsightsResponse>(
      this.buildUrl('business-timing'),
      request,
      config,
    );
  }

  /**
   * Analyze compatibility between departments or divisions.
   *
   * @param request - Department representatives' birth data
   * @param config - Optional HTTP request configuration
   * @returns Department compatibility analysis
   */
  async getDepartmentCompatibility(
    request: BusinessMultipleRequest,
    config?: RequestConfig,
  ): Promise<BusinessInsightsResponse> {
    validateBusinessMultipleRequest(request, 'BusinessDepartmentCompatibilityRequest', 2);
    return this.http.post<BusinessMultipleRequest, BusinessInsightsResponse>(
      this.buildUrl('department-compatibility'),
      request,
      config,
    );
  }

  /**
   * Analyze succession planning compatibility.
   *
   * @param request - Current leader and successor birth data
   * @param config - Optional HTTP request configuration
   * @returns Succession planning analysis
   */
  async getSuccessionPlanning(
    request: BusinessMultipleRequest,
    config?: RequestConfig,
  ): Promise<BusinessInsightsResponse> {
    validateBusinessMultipleRequest(request, 'BusinessSuccessionPlanningRequest', 2);
    return this.http.post<BusinessMultipleRequest, BusinessInsightsResponse>(
      this.buildUrl('succession-planning'),
      request,
      config,
    );
  }
}

