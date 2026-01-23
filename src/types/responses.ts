import type { components } from './generated/api';
import type {
  ActivePointType,
  KeywordsCategory,
  LifeAreasLanguage,
  Subject,
} from './requests';

type Schemas = components['schemas'];

export type PlanetaryPosition = Schemas['PlanetaryPosition'];

export interface PlanetaryPositionsResponse {
  positions: PlanetaryPosition[];
}

export type HouseCusp = Schemas['HouseCusp'];

export type Aspect = Schemas['Aspect'];

export interface ChartData {
  planetary_positions: PlanetaryPosition[];
  house_cusps: HouseCusp[];
  aspects: Aspect[];
  fixed_stars?: Record<string, unknown> | null;
}

export type LunarMetricsResponse = Schemas['LunarMetricsResponse'];

export type CompositeChartResponse = Schemas['CompositeChartResponse'];

export type SynastryChartResponse = Schemas['SynastryChartResponse'];


/**
 * Weekly horoscope for a sun sign
 */
export interface SunSignWeeklyHoroscopeResponse {
  /** Zodiac sign */
  sign: string;
  /** Week start date */
  week_start: string;
  /** Week end date */
  week_end: string;
  /** Overall theme for the week */
  theme?: string;
  /** Daily breakdowns */
  days?: Array<{
    date: string;
    prediction: string;
    rating?: number;
  }>;
  /** General prediction text */
  prediction?: string;
  [key: string]: unknown;
}

/**
 * Monthly horoscope for a sun sign
 */
export interface SunSignMonthlyHoroscopeResponse {
  /** Zodiac sign */
  sign: string;
  /** Month (1-12) */
  month: number;
  /** Year */
  year: number;
  /** Overall theme for the month */
  theme?: string;
  /** Weekly breakdowns */
  weeks?: Array<{
    week_number: number;
    prediction: string;
    rating?: number;
  }>;
  /** General prediction text */
  prediction?: string;
  /** Life area predictions */
  life_areas?: Record<string, string>;
  [key: string]: unknown;
}

/**
 * Yearly horoscope for a sun sign
 */
export interface SunSignYearlyHoroscopeResponse {
  /** Zodiac sign */
  sign: string;
  /** Year */
  year: number;
  /** Overall theme for the year */
  theme?: string;
  /** Monthly breakdowns */
  months?: Array<{
    month: number;
    prediction: string;
    rating?: number;
  }>;
  /** General prediction text */
  prediction?: string;
  /** Life area predictions */
  life_areas?: Record<string, string>;
  /** Key dates */
  key_dates?: Array<{
    date: string;
    event: string;
  }>;
  [key: string]: unknown;
}

/**
 * Text-based horoscope response
 */
export interface HoroscopeTextResponse {
  /** Zodiac sign */
  sign: string;
  /** Date for the horoscope */
  date: string;
  /** Horoscope text content */
  text: string;
  /** Language code */
  language?: string;
  /** Tradition used for interpretation */
  tradition?: string;
  [key: string]: unknown;
}

/**
 * Chinese horoscope response
 */
export interface ChineseHoroscopeResponse {
  /** Chinese zodiac animal */
  animal: string;
  /** Year of the animal */
  year: number;
  /** Horoscope text */
  horoscope: string;
  /** Element (Wood, Fire, Earth, Metal, Water) */
  element?: string;
  /** Yin/Yang polarity */
  polarity?: string;
  [key: string]: unknown;
}

/**
 * Pillar in BaZi chart (Year, Month, Day, or Hour)
 */
export interface BaZiPillar {
  /** Heavenly Stem */
  heavenly_stem: string;
  /** Earthly Branch */
  earthly_branch: string;
  /** Hidden Stems in the branch */
  hidden_stems?: string[];
  /** Element of the pillar */
  element?: string;
  /** Animal associated with branch */
  animal?: string;
  [key: string]: unknown;
}

/**
 * BaZi (Four Pillars of Destiny) response
 */
export interface BaZiResponse {
  /** Year pillar */
  year_pillar: BaZiPillar;
  /** Month pillar */
  month_pillar: BaZiPillar;
  /** Day pillar (Day Master) */
  day_pillar: BaZiPillar;
  /** Hour pillar */
  hour_pillar: BaZiPillar;
  /** Day Master element */
  day_master?: string;
  /** Day Master strength */
  day_master_strength?: string;
  /** Five elements balance */
  elements_balance?: Record<string, number>;
  /** Favorable elements */
  favorable_elements?: string[];
  /** Unfavorable elements */
  unfavorable_elements?: string[];
  /** Ten Gods analysis */
  ten_gods?: Record<string, unknown>;
  [key: string]: unknown;
}

/**
 * Chinese astrology compatibility response
 */
export interface ChineseCompatibilityResponse {
  /** Overall compatibility score (0-100) */
  score: number;
  /** Compatibility rating */
  rating: string;
  /** First person's animal */
  animal1: string;
  /** Second person's animal */
  animal2: string;
  /** Compatibility description */
  description: string;
  /** Strengths in the relationship */
  strengths?: string[];
  /** Challenges in the relationship */
  challenges?: string[];
  /** Element compatibility */
  element_compatibility?: {
    element1: string;
    element2: string;
    relationship: string;
  };
  [key: string]: unknown;
}

/**
 * Single luck pillar (10-year period)
 */
export interface LuckPillar {
  /** Age range start */
  age_start: number;
  /** Age range end */
  age_end: number;
  /** Heavenly Stem */
  heavenly_stem: string;
  /** Earthly Branch */
  earthly_branch: string;
  /** Element */
  element?: string;
  /** Interpretation */
  interpretation?: string;
  [key: string]: unknown;
}

/**
 * Luck Pillars (Da Yun) response
 */
export interface LuckPillarsResponse {
  /** List of luck pillars */
  luck_pillars: LuckPillar[];
  /** Current luck pillar index */
  current_pillar_index?: number;
  /** Luck pillar start age */
  start_age?: number;
  /** Direction (forward/backward) */
  direction?: string;
  [key: string]: unknown;
}

/**
 * Ming Gua (Life Gua) response for Feng Shui
 */
export interface MingGuaResponse {
  /** Gua number (1-9) */
  gua_number: number;
  /** Gua name */
  gua_name: string;
  /** Group (East or West) */
  group: string;
  /** Favorable directions */
  favorable_directions: string[];
  /** Unfavorable directions */
  unfavorable_directions: string[];
  /** Best direction for different purposes */
  best_for?: Record<string, string>;
  /** Trigram information */
  trigram?: {
    name: string;
    element: string;
    attribute: string;
  };
  [key: string]: unknown;
}

/**
 * Chinese five elements balance response
 */
export interface ChineseElementsResponse {
  /** Year being analyzed */
  year: number;
  /** Dominant element */
  dominant_element: string;
  /** Element balance percentages */
  balance: Record<string, number>;
  /** Element interactions */
  interactions?: Array<{
    element1: string;
    element2: string;
    relationship: string;
  }>;
  /** Recommendations based on balance */
  recommendations?: string[];
  [key: string]: unknown;
}

/**
 * Single solar term
 */
export interface SolarTerm {
  /** Solar term name */
  name: string;
  /** Date of the solar term */
  date: string;
  /** Description */
  description?: string;
  /** Season */
  season?: string;
  [key: string]: unknown;
}

/**
 * Chinese 24 Solar Terms response
 */
export interface ChineseSolarTermsResponse {
  /** Year */
  year: number;
  /** List of 24 solar terms */
  solar_terms: SolarTerm[];
  [key: string]: unknown;
}

/**
 * Chinese yearly forecast response
 */
export interface ChineseYearlyForecastResponse {
  /** Forecast year */
  year: number;
  /** Animal of the year */
  year_animal: string;
  /** Person's animal */
  birth_animal: string;
  /** Overall fortune rating */
  fortune_rating: number;
  /** Monthly forecasts */
  monthly_forecasts?: Array<{
    month: number;
    forecast: string;
    rating?: number;
  }>;
  /** Life area forecasts */
  life_areas?: Record<string, {
    rating: number;
    forecast: string;
  }>;
  /** Lucky elements for the year */
  lucky_elements?: string[];
  /** Auspicious dates */
  auspicious_dates?: string[];
  [key: string]: unknown;
}

/**
 * Chinese zodiac animal information
 */
export interface ChineseZodiacResponse {
  /** Animal name */
  animal: string;
  /** Years of this animal */
  years: number[];
  /** Fixed element */
  fixed_element: string;
  /** Yin/Yang polarity */
  polarity: string;
  /** Personality traits */
  traits: string[];
  /** Compatible animals */
  compatible_with: string[];
  /** Incompatible animals */
  incompatible_with: string[];
  /** Lucky numbers */
  lucky_numbers?: number[];
  /** Lucky colors */
  lucky_colors?: string[];
  /** Description */
  description?: string;
  [key: string]: unknown;
}
export type EclipseUpcomingResponse = Schemas['EclipseUpcomingResponse'];
export type EclipseNatalCheckResponse = Schemas['EclipseNatalCheckResponse'];
export type EclipseInterpretationResponse = Schemas['EclipseInterpretationResponse'];
/**
 * Moon phase information
 */
export interface MoonPhase {
  /** Phase name (New Moon, First Quarter, Full Moon, Last Quarter) */
  phase: string;
  /** Date and time of the phase */
  datetime: string;
  /** Zodiac sign */
  sign?: string;
  /** Degree in sign */
  degree?: number;
  [key: string]: unknown;
}

/**
 * Lunar phases response
 */
export interface LunarPhasesResponse {
  /** Start date of the range */
  start_date: string;
  /** End date of the range */
  end_date: string;
  /** List of moon phases */
  phases: MoonPhase[];
  [key: string]: unknown;
}

/**
 * Lunar event (ingress, aspect, etc.)
 */
export interface LunarEvent {
  /** Event type */
  type: string;
  /** Date and time */
  datetime: string;
  /** Description */
  description?: string;
  /** Related sign or planet */
  sign?: string;
  planet?: string;
  [key: string]: unknown;
}

/**
 * Lunar events response
 */
export interface LunarEventsResponse {
  /** Start date of the range */
  start_date: string;
  /** End date of the range */
  end_date: string;
  /** List of lunar events */
  events: LunarEvent[];
  [key: string]: unknown;
}

/**
 * Lunar mansion information
 */
export interface LunarMansion {
  /** Mansion number (1-28) */
  number: number;
  /** Mansion name */
  name: string;
  /** Arabic/Indian name variant */
  arabic_name?: string;
  indian_name?: string;
  /** Nature of the mansion */
  nature?: string;
  /** Keywords */
  keywords?: string[];
  /** Activities favored */
  favorable_for?: string[];
  /** Activities to avoid */
  unfavorable_for?: string[];
  [key: string]: unknown;
}

/**
 * Lunar mansions response
 */
export interface LunarMansionsResponse {
  /** Current lunar mansion */
  current_mansion: LunarMansion;
  /** Date/time of calculation */
  datetime?: string;
  /** Moon's degree */
  moon_degree?: number;
  /** All mansions list (optional) */
  all_mansions?: LunarMansion[];
  [key: string]: unknown;
}

/**
 * Void of course period
 */
export interface VoidOfCoursePeriod {
  /** Start time of VOC */
  start: string;
  /** End time of VOC */
  end: string;
  /** Duration in hours */
  duration_hours?: number;
  /** Last aspect before void */
  last_aspect?: string;
  /** Sign Moon is leaving */
  from_sign?: string;
  /** Sign Moon is entering */
  to_sign?: string;
  [key: string]: unknown;
}

/**
 * Void of course Moon response
 */
export interface VoidOfCourseResponse {
  /** Start date of the range */
  start_date: string;
  /** End date of the range */
  end_date: string;
  /** List of VOC periods */
  periods: VoidOfCoursePeriod[];
  [key: string]: unknown;
}

/**
 * Lunar calendar day entry
 */
export interface LunarCalendarDay {
  /** Date */
  date: string;
  /** Moon phase name */
  phase?: string;
  /** Moon sign */
  sign?: string;
  /** Lunar mansion */
  mansion?: number;
  /** Void of course times */
  void_of_course?: VoidOfCoursePeriod | null;
  /** Special events */
  events?: string[];
  [key: string]: unknown;
}

/**
 * Lunar calendar response
 */
export interface LunarCalendarResponse {
  /** Year */
  year: number;
  /** Calendar days */
  days?: LunarCalendarDay[];
  /** Monthly summaries */
  months?: Array<{
    month: number;
    new_moon?: string;
    full_moon?: string;
    eclipses?: string[];
  }>;
  [key: string]: unknown;
}
/**
 * Single numerology number with meaning
 */
export interface NumerologyNumber {
  /** Number value */
  value: number;
  /** Number name (e.g., "Life Path", "Expression") */
  name: string;
  /** Interpretation/meaning */
  meaning?: string;
  /** Keywords associated */
  keywords?: string[];
  [key: string]: unknown;
}

/**
 * Core numerology numbers response
 */
export interface NumerologyCoreResponse {
  /** Life Path number */
  life_path: NumerologyNumber;
  /** Expression/Destiny number */
  expression: NumerologyNumber;
  /** Soul Urge/Heart's Desire number */
  soul_urge: NumerologyNumber;
  /** Personality number */
  personality: NumerologyNumber;
  /** Birthday number */
  birthday?: NumerologyNumber;
  /** Maturity number */
  maturity?: NumerologyNumber;
  [key: string]: unknown;
}

/**
 * Comprehensive numerology report response
 */
export interface NumerologyComprehensiveResponse {
  /** Core numbers */
  core_numbers: NumerologyCoreResponse;
  /** Challenge numbers */
  challenges?: NumerologyNumber[];
  /** Pinnacle numbers */
  pinnacles?: NumerologyNumber[];
  /** Personal year number */
  personal_year?: NumerologyNumber;
  /** Personal month number */
  personal_month?: NumerologyNumber;
  /** Personal day number */
  personal_day?: NumerologyNumber;
  /** Karmic lessons */
  karmic_lessons?: number[];
  /** Karmic debts */
  karmic_debts?: number[];
  /** Hidden passion */
  hidden_passion?: NumerologyNumber;
  /** Interpretation text */
  interpretation?: string;
  [key: string]: unknown;
}

/**
 * Numerology compatibility response
 */
export interface NumerologyCompatibilityResponse {
  /** Overall compatibility score (0-100) */
  score: number;
  /** Compatibility rating */
  rating: string;
  /** Person 1's core numbers */
  person1: NumerologyCoreResponse;
  /** Person 2's core numbers */
  person2: NumerologyCoreResponse;
  /** Life path compatibility */
  life_path_compatibility?: {
    score: number;
    description: string;
  };
  /** Expression compatibility */
  expression_compatibility?: {
    score: number;
    description: string;
  };
  /** Strengths */
  strengths?: string[];
  /** Challenges */
  challenges?: string[];
  /** Overall analysis */
  analysis?: string;
  [key: string]: unknown;
}
export type TarotGlossaryResponse = Schemas['TarotGlossaryResponse'];
export type TarotReportResponse = Schemas['TarotReportResponse'];
export type TreeOfLifeResponse = Schemas['TreeOfLifeResponse'];
export type QuintessenceResponse = Schemas['QuintessenceResponse'];
export type ElementalDignitiesResponse = Schemas['ElementalDignitiesResponse'];
export type TimingAnalysisResponse = Schemas['TimingAnalysisResponse'];
export type OptimalTimesResponse = Schemas['OptimalTimesResponse'];
export type TarotTransitReportResponse = Schemas['TransitReportResponse'];
export type TarotNatalReportResponse = Schemas['app__api__v3__schemas__tarot_models__NatalReportResponse'];
export type TarotSynastryReportResponse = Schemas['app__api__v3__schemas__tarot_models__SynastryReportResponse'];
/**
 * Tarot card in a draw
 */
export interface DrawnTarotCard {
  /** Card ID */
  id: string;
  /** Card name */
  name: string;
  /** Arcana (Major/Minor) */
  arcana: string;
  /** Suit (for Minor Arcana) */
  suit?: string | null;
  /** Card number */
  number?: number;
  /** Whether card is reversed */
  is_reversed: boolean;
  /** Position in spread */
  position?: number;
  /** Position name */
  position_name?: string;
  /** Keywords */
  keywords?: string[];
  /** Brief meaning */
  meaning?: string;
  [key: string]: unknown;
}

/**
 * Tarot draw response
 */
export interface TarotDrawResponse {
  /** Draw ID */
  draw_id?: string;
  /** Timestamp */
  timestamp?: string;
  /** Spread type used */
  spread_type?: string;
  /** Cards drawn */
  cards: DrawnTarotCard[];
  /** Whether reversals are enabled */
  use_reversals?: boolean;
  [key: string]: unknown;
}

/**
 * Daily tarot card response
 */
export interface TarotDailyCardResponse {
  /** Date */
  date: string;
  /** Card of the day */
  card: DrawnTarotCard;
  /** Daily message/guidance */
  message?: string;
  /** Affirmation */
  affirmation?: string;
  /** Keywords for the day */
  keywords?: string[];
  [key: string]: unknown;
}

/**
 * Tarot card search result
 */
export interface TarotCardSearchResult {
  /** Card ID */
  id: string;
  /** Card name */
  name: string;
  /** Arcana */
  arcana: string;
  /** Suit (for Minor Arcana) */
  suit?: string | null;
  /** Number */
  number?: number;
  /** Search relevance score */
  relevance?: number;
  [key: string]: unknown;
}

/**
 * Tarot card search response
 */
export interface TarotCardSearchResponse {
  /** Search query */
  query?: string;
  /** Total results */
  total: number;
  /** Matching cards */
  cards: TarotCardSearchResult[];
  [key: string]: unknown;
}

/**
 * Detailed tarot card information
 */
export interface TarotCardDetailResponse {
  /** Card ID */
  id: string;
  /** Card name */
  name: string;
  /** Arcana (Major/Minor) */
  arcana: string;
  /** Suit (for Minor Arcana) */
  suit?: string | null;
  /** Card number */
  number?: number;
  /** Astrological correspondence */
  astrological_correspondence?: string;
  /** Element */
  element?: string;
  /** Hebrew letter (for Major Arcana) */
  hebrew_letter?: string;
  /** Upright keywords */
  keywords_upright?: string[];
  /** Reversed keywords */
  keywords_reversed?: string[];
  /** Upright meaning */
  meaning_upright?: string;
  /** Reversed meaning */
  meaning_reversed?: string;
  /** Description of imagery */
  description?: string;
  /** Advice */
  advice?: string;
  /** Related cards */
  related_cards?: string[];
  [key: string]: unknown;
}
export type BirthCardResponse = Schemas['BirthCardResponse'];
export type PetPersonalityResponse = Schemas['PetPersonalityResponse'];
export type PetCompatibilityResponse = Schemas['PetCompatibilityResponse'];
export type PetTrainingWindowsResponse = Schemas['PetTrainingWindowsResponse'];
export type PetHealthSensitivitiesResponse = Schemas['PetHealthSensitivitiesResponse'];
export type MultiPetDynamicsResponse = Schemas['MultiPetDynamicsResponse'];
/**
 * Generic insights response
 */
export interface InsightsResponse {
  /** Insight type */
  type?: string;
  /** Main insight text */
  insight: string;
  /** Rating or score */
  rating?: number;
  /** Keywords */
  keywords?: string[];
  /** Recommendations */
  recommendations?: string[];
  [key: string]: unknown;
}

/**
 * Market timing window
 */
export interface MarketTimingWindow {
  /** Window start */
  start: string;
  /** Window end */
  end: string;
  /** Market tendency (bullish/bearish/neutral) */
  tendency: string;
  /** Strength (1-10) */
  strength?: number;
  /** Sectors affected */
  sectors?: string[];
  /** Reasoning */
  reasoning?: string;
  [key: string]: unknown;
}

/**
 * Market timing response
 */
export interface MarketTimingResponse {
  /** Analysis date range start */
  start_date: string;
  /** Analysis date range end */
  end_date: string;
  /** Timing windows */
  windows: MarketTimingWindow[];
  /** Current market phase */
  current_phase?: string;
  /** Key planetary aspects affecting markets */
  key_aspects?: Array<{
    aspect: string;
    date: string;
    impact: string;
  }>;
  [key: string]: unknown;
}

/**
 * Personal trading style insight
 */
export interface PersonalTradingResponse {
  /** Trading style based on natal chart */
  trading_style: string;
  /** Risk tolerance */
  risk_tolerance: string;
  /** Favorable trading times */
  favorable_times?: string[];
  /** Sectors aligned with chart */
  favorable_sectors?: string[];
  /** Trading strengths */
  strengths?: string[];
  /** Trading weaknesses to watch */
  weaknesses?: string[];
  /** Personal timing windows */
  personal_windows?: MarketTimingWindow[];
  [key: string]: unknown;
}

/**
 * Gann astrological analysis response
 */
export interface GannAnalysisResponse {
  /** Analysis date */
  date: string;
  /** Gann angles active */
  active_angles?: Array<{
    angle: string;
    strength: number;
    interpretation: string;
  }>;
  /** Square of Nine analysis */
  square_of_nine?: Record<string, unknown>;
  /** Time cycles */
  time_cycles?: Array<{
    cycle: string;
    phase: string;
    next_change: string;
  }>;
  /** Price projections */
  projections?: Array<{
    level: number;
    type: string;
    significance: string;
  }>;
  [key: string]: unknown;
}

/**
 * Bradley Siderograph response
 */
export interface BradleySiderographResponse {
  /** Date range start */
  start_date: string;
  /** Date range end */
  end_date: string;
  /** Daily siderograph values */
  daily_values: Array<{
    date: string;
    value: number;
    trend?: string;
  }>;
  /** Key turning points */
  turning_points?: Array<{
    date: string;
    type: string;
    significance: number;
  }>;
  /** Current market correlation */
  correlation_note?: string;
  [key: string]: unknown;
}

/**
 * Cryptocurrency timing response
 */
export interface CryptoTimingResponse {
  /** Analysis date */
  date: string;
  /** Overall crypto market tendency */
  market_tendency: string;
  /** Timing windows */
  windows: MarketTimingWindow[];
  /** Specific crypto insights */
  crypto_insights?: Record<string, {
    tendency: string;
    volatility: string;
    key_dates?: string[];
  }>;
  /** Relevant aspects */
  aspects?: Array<{
    aspect: string;
    date: string;
    crypto_impact: string;
  }>;
  [key: string]: unknown;
}

/**
 * Forex timing response
 */
export interface ForexTimingResponse {
  /** Analysis date */
  date: string;
  /** Currency pair insights */
  currency_pairs?: Record<string, {
    tendency: string;
    strength: number;
    key_levels?: number[];
  }>;
  /** Timing windows */
  windows: MarketTimingWindow[];
  /** Central bank related timing */
  central_bank_timing?: Array<{
    bank: string;
    event: string;
    date: string;
    astrological_note?: string;
  }>;
  [key: string]: unknown;
}

/**
 * Business astrology insights response
 */
export interface BusinessInsightsResponse {
  /** Business type analyzed */
  business_type?: string;
  /** Favorable periods for business activities */
  favorable_periods?: Array<{
    activity: string;
    start: string;
    end: string;
    rating: number;
  }>;
  /** Partnership compatibility */
  partnership_insights?: {
    score: number;
    strengths: string[];
    challenges: string[];
  };
  /** Launch timing recommendations */
  launch_timing?: Array<{
    date: string;
    quality: string;
    best_for: string[];
  }>;
  /** Industry-specific insights */
  industry_insights?: Record<string, string>;
  [key: string]: unknown;
}
export type SvgString = string;
/**
 * Fixed star position data
 */
export interface FixedStarPosition {
  /** Star name */
  name: string;
  /** Traditional name */
  traditional_name?: string;
  /** Zodiac sign */
  sign: string;
  /** Degree in sign */
  degree: number;
  /** Absolute longitude */
  longitude: number;
  /** Latitude */
  latitude?: number;
  /** Magnitude */
  magnitude?: number;
  /** Nature (planetary correspondence) */
  nature?: string;
  /** Keywords */
  keywords?: string[];
  [key: string]: unknown;
}

/**
 * Fixed stars positions response
 */
export interface FixedStarsPositionsResponse {
  /** Date of calculation */
  date: string;
  /** List of fixed star positions */
  stars: FixedStarPosition[];
  /** Preset used */
  preset?: string;
  [key: string]: unknown;
}

/**
 * Fixed star conjunction with natal planet
 */
export interface FixedStarConjunction {
  /** Star name */
  star: string;
  /** Natal planet/point */
  planet: string;
  /** Orb of conjunction */
  orb: number;
  /** Whether applying or separating */
  applying?: boolean;
  /** Star nature */
  nature?: string;
  /** Interpretation */
  interpretation?: string;
  [key: string]: unknown;
}

/**
 * Fixed stars conjunctions response
 */
export interface FixedStarsConjunctionsResponse {
  /** Subject information */
  subject?: Record<string, unknown>;
  /** List of conjunctions */
  conjunctions: FixedStarConjunction[];
  /** Orb used for calculation */
  orb_used?: number;
  [key: string]: unknown;
}

/**
 * Fixed stars report section
 */
export interface FixedStarsReportSection {
  /** Section title */
  title: string;
  /** Stars in this section */
  stars: Array<{
    star: string;
    planet?: string;
    interpretation: string;
    keywords?: string[];
  }>;
  [key: string]: unknown;
}

/**
 * Fixed stars report response
 */
export interface FixedStarsReportResponse {
  /** Report title */
  title?: string;
  /** Subject information */
  subject?: Record<string, unknown>;
  /** Report sections */
  sections: FixedStarsReportSection[];
  /** Summary */
  summary?: string;
  /** Key stars for this chart */
  key_stars?: string[];
  [key: string]: unknown;
}

/**
 * Fixed star preset information
 */
export interface FixedStarPreset {
  /** Preset ID */
  id: string;
  /** Preset name */
  name: string;
  /** Description */
  description?: string;
  /** Number of stars in preset */
  star_count: number;
  /** Star names in preset */
  stars?: string[];
  [key: string]: unknown;
}

/**
 * Fixed stars presets response
 */
export interface FixedStarsPresetsResponse {
  /** Available presets */
  presets: FixedStarPreset[];
  [key: string]: unknown;
}
export type GlobalAnalysisResponse = Schemas['GlobalAnalysisResponse'];
export type PersonalAnalysisResponse = Schemas['PersonalAnalysisResponse'];

export type TransitChartResponse = Schemas['TransitChartResponse'];

export type SolarReturnChartResponse = Schemas['SolarReturnChartResponse'];

export type LunarReturnChartResponse = Schemas['LunarReturnChartResponse'];

export type SolarReturnTransitChartResponse = Schemas['SolarReturnTransitChartResponse'];

export type LunarReturnTransitChartResponse = Schemas['LunarReturnTransitChartResponse'];

export type ProgressionChartResponse = Schemas['ProgressionChartResponse'];

export type DirectionChartResponse = Schemas['DirectionChartResponse'];

export type NatalTransitChartResponse = Schemas['NatalTransitChartResponse'];

export type TransitEvent = Schemas['TransitEvent'];

export type InterpretedTransitEvent = Schemas['InterpretedTransitEvent'];

export interface Interpretation {
  title: string;
  text: string;
}

export interface ReportInterpretation {
  factor: string;
  text: string;
}

export interface ReportSection {
  title: string;
  interpretations: ReportInterpretation[];
}

export interface NatalChartResponse {
  subject_data: Record<string, unknown>;
  chart_data: ChartData;
}

export interface NatalReportResponse {
  subject: Record<string, unknown>;
  interpretations: Interpretation[];
}

export interface SynastryReportResponse {
  report_title: string;
  sections: ReportSection[];
}

export interface ActivePoint {
  id: string;
  description: string;
  type: ActivePointType;
  strength?: number | null;
  [key: string]: unknown;
}

export interface ActivePointsResponse {
  items: ActivePoint[];
  [key: string]: unknown;
}

export type PrimaryActivePointsResponse = ActivePointsResponse;

export interface CountryReference {
  name: string;
  iso: string;
  capital?: string | null;
  population?: number | null;
  continent?: string | null;
  currency?: string | null;
  [key: string]: unknown;
}

export interface CountriesResponse {
  items: CountryReference[];
  total?: number;
  [key: string]: unknown;
}

export interface ElementReference {
  id: string;
  description: string;
  [key: string]: unknown;
}

export interface ElementsResponse {
  items: ElementReference[];
  [key: string]: unknown;
}

export interface FixedStarReference {
  id: string;
  description: string;
  [key: string]: unknown;
}

export interface FixedStarsResponse {
  items: FixedStarReference[];
  [key: string]: unknown;
}

export interface HouseSystemReference {
  id: string;
  description: string;
  [key: string]: unknown;
}

export interface HouseSystemsResponse {
  items: HouseSystemReference[];
  [key: string]: unknown;
}

export interface HouseInfo {
  number: number;
  name: string;
  themes?: string[];
  primary_theme?: string | null;
  life_areas?: string[];
  traditional_meaning?: string;
  modern_keywords?: string[];
  [key: string]: unknown;
}

export interface AvailableHouseSystem {
  code: string;
  name: string;
  description: string;
  category?: string | null;
  usage?: string | null;
  is_default?: boolean;
  [key: string]: unknown;
}

export interface HousesResponse {
  house_system: string;
  houses: HouseInfo[];
  available_systems?: AvailableHouseSystem[];
  [key: string]: unknown;
}

export interface KeywordCollection {
  id: string;
  name: string;
  keywords: string[];
  total_keywords?: number;
  [key: string]: unknown;
}

export interface KeywordsResponse {
  category: KeywordsCategory;
  total_concepts?: number;
  keywords: KeywordCollection[];
  [key: string]: unknown;
}

export interface LanguageReference {
  id: string;
  description: string;
  [key: string]: unknown;
}

export interface LanguagesResponse {
  items: LanguageReference[];
  [key: string]: unknown;
}

export interface LifeArea {
  id: string;
  name: string;
  description: string;
  keywords?: string[];
  category?: string;
  emoji?: string | null;
  primary_planets?: string[];
  secondary_planets?: string[];
  primary_houses?: number[];
  secondary_houses?: number[];
  preferred_lines?: string[];
  strength_weight?: number;
  [key: string]: unknown;
}

export interface LifeAreasResponse {
  language: LifeAreasLanguage;
  total_areas: number;
  life_areas: LifeArea[];
  [key: string]: unknown;
}

export interface ThemeReference {
  id: string;
  description: string;
  [key: string]: unknown;
}

export interface ThemesResponse {
  items: ThemeReference[];
  [key: string]: unknown;
}

/**
 * Planet dignity information
 */
export interface PlanetDignity {
  /** Planet name */
  planet: string;
  /** Sign planet is in */
  sign: string;
  /** Dignity type (domicile, exaltation, triplicity, term, face, exile, fall) */
  dignity_type?: string;
  /** Is dignified */
  is_dignified?: boolean;
  /** Is debilitated */
  is_debilitated?: boolean;
  /** Domicile ruler */
  domicile?: boolean;
  /** Exaltation */
  exaltation?: boolean;
  /** Triplicity ruler (day/night/participating) */
  triplicity?: string | null;
  /** Term ruler */
  term?: string | null;
  /** Face/Decan ruler */
  face?: string | null;
  /** Exile/Detriment */
  exile?: boolean;
  /** Fall */
  fall?: boolean;
  /** Peregrine (no essential dignity) */
  peregrine?: boolean;
  /** Dignity score */
  score?: number;
  [key: string]: unknown;
}

/**
 * Traditional analysis response
 */
export interface TraditionalAnalysisResponse {
  /** Subject information */
  subject?: Record<string, unknown>;
  /** Sect (day/night chart) */
  sect: {
    is_day_chart: boolean;
    sect_light: string;
    benefic_of_sect: string;
    malefic_of_sect: string;
  };
  /** Planet dignities */
  dignities: PlanetDignity[];
  /** Arabic lots/parts */
  lots?: Array<{
    name: string;
    sign: string;
    degree: number;
    house?: number;
  }>;
  /** Almuten figuris */
  almuten?: string;
  /** Hyleg and alcochoden */
  hyleg?: {
    hyleg: string;
    alcochoden?: string;
  };
  [key: string]: unknown;
}

/**
 * Essential dignities analysis response
 */
export interface DignitiesAnalysisResponse {
  /** Planet dignities */
  dignities: PlanetDignity[];
  /** Dignity score summary */
  summary?: {
    most_dignified: string;
    most_debilitated: string;
    total_score: number;
  };
  /** Mutual receptions */
  mutual_receptions?: Array<{
    planet1: string;
    planet2: string;
    type: string;
  }>;
  [key: string]: unknown;
}

/**
 * Arabic/Hellenistic lot
 */
export interface TraditionalLot {
  /** Lot name */
  name: string;
  /** Formula description */
  formula?: string;
  /** Sign */
  sign: string;
  /** Degree in sign */
  degree: number;
  /** Absolute longitude */
  longitude?: number;
  /** House placement */
  house?: number;
  /** Lot ruler */
  ruler?: string;
  /** Interpretation */
  interpretation?: string;
  [key: string]: unknown;
}

/**
 * Traditional lots response
 */
export interface TraditionalLotsResponse {
  /** Calculated lots */
  lots: TraditionalLot[];
  /** Sect used for calculation */
  sect?: string;
  [key: string]: unknown;
}

/**
 * Profections analysis response
 */
export interface ProfectionsAnalysisResponse {
  /** Current age */
  age: number;
  /** Current profected house */
  current_house: number;
  /** Lord of the year */
  lord_of_year: string;
  /** Lord's natal condition */
  lord_condition?: {
    sign: string;
    house: number;
    dignities?: PlanetDignity;
  };
  /** Annual themes */
  themes?: string[];
  /** Interpretation */
  interpretation?: string;
  [key: string]: unknown;
}

/**
 * Annual profection response
 */
export interface AnnualProfectionResponse {
  /** Year */
  year: number;
  /** Age during this year */
  age: number;
  /** Profected house */
  profected_house: number;
  /** Lord of the year */
  lord_of_year: string;
  /** Sign of profected ascendant */
  profected_sign: string;
  /** Themes for the year */
  themes?: string[];
  /** Key transits to lord */
  key_transits?: Array<{
    planet: string;
    aspect: string;
    date: string;
  }>;
  /** Interpretation */
  interpretation?: string;
  [key: string]: unknown;
}

/**
 * Profection timeline entry
 */
export interface ProfectionTimelineEntry {
  /** Year */
  year: number;
  /** Age */
  age: number;
  /** Profected house */
  house: number;
  /** Lord of that year */
  lord: string;
  /** Sign */
  sign: string;
  [key: string]: unknown;
}

/**
 * Profection timeline response
 */
export interface ProfectionTimelineResponse {
  /** Start year */
  start_year: number;
  /** End year */
  end_year: number;
  /** Timeline entries */
  timeline: ProfectionTimelineEntry[];
  /** Current entry */
  current?: ProfectionTimelineEntry;
  [key: string]: unknown;
}

/**
 * Traditional glossary entry
 */
export interface TraditionalGlossaryEntry {
  /** Term ID */
  id: string;
  /** Term name */
  name: string;
  /** Definition */
  definition: string;
  /** Category */
  category?: string;
  /** Related terms */
  related?: string[];
  [key: string]: unknown;
}

/**
 * Traditional glossary response
 */
export interface TraditionalGlossaryResponse {
  /** Glossary entries */
  entries: TraditionalGlossaryEntry[];
  /** Category if filtered */
  category?: string;
  /** Total entries */
  total?: number;
  [key: string]: unknown;
}

/**
 * Traditional capabilities response
 */
export interface TraditionalCapabilitiesResponse {
  /** Supported dignities systems */
  dignities_systems?: string[];
  /** Supported lots */
  supported_lots?: string[];
  /** Supported timing techniques */
  timing_techniques?: string[];
  /** Available glossary categories */
  glossary_categories?: string[];
  /** API version */
  version?: string;
  [key: string]: unknown;
}

export interface ZodiacTypeReference {
  id: string;
  description: string;
  [key: string]: unknown;
}

export interface ZodiacTypesResponse {
  items: ZodiacTypeReference[];
  [key: string]: unknown;
}

export type AstrocartographyLinesResponse = Schemas['AstrocartographyLinesResponse'];
export type AstrocartographyMapResponse = Schemas['AstrocartographyMapResponse'];
export type ParanMapResponse = Schemas['ParanMapResponse'];
export type LocationAnalysisResponse = Schemas['LocationAnalysisResponse'];
export type CompareLocationsResponse = Schemas['CompareLocationsResponse'];
export type PowerZonesResponse = Schemas['PowerZonesResponse'];
export type LineMeaningsResponse = Schemas['LineMeaningsResponse'];
export type SearchLocationsResponse = Schemas['SearchLocationsResponse'];
export type RelocationChartResponse = Schemas['RelocationChartResponse'];
export type SupportedFeaturesResponse = Schemas['SupportedFeaturesResponse'];

export type CompositeReportResponse = Schemas['CompositeReportResponse'];
export type RelationshipScoreResponse = Schemas['RelationshipScoreResponse'];
export type NatalTransitReportResponse = Schemas['NatalTransitReportResponse'];
export type ProgressionReportResponse = Schemas['ProgressionReportResponse'];
export type DirectionReportResponse = Schemas['DirectionReportResponse'];
export type LunarReturnReportResponse = Schemas['LunarReturnReportResponse'];
export type SolarReturnReportResponse = Schemas['SolarReturnReportResponse'];
export type LunarReturnTransitReportResponse = Schemas['LunarReturnTransitReportResponse'];
export type SolarReturnTransitReportResponse = Schemas['SolarReturnTransitReportResponse'];
export type LunarAnalysisResponse = Schemas['LunarAnalysisResponse'];

export interface LifeAreaInsight {
  area: string;
  title: string;
  prediction: string;
  rating: number;
  keywords?: string[];
  reasoning?: string;
}

export interface PlanetaryInfluence {
  planet: string;
  aspect_type: string;
  description: string;
  strength: number;
  natal_planet?: string;
  aspect_name?: string;
  orb?: number;
  reasoning?: string;
}

export interface LuckyElements {
  colors?: string[];
  numbers?: number[];
  stones?: string[];
  directions?: string[];
  times?: string[];
}

export interface MoonInsight {
  phase: string;
  sign: string;
  prediction: string;
  illumination?: number;
}

export interface PersonalDailyHoroscopeResponse {
  date: string;
  overall_theme: string;
  overall_rating: number;
  life_areas: LifeAreaInsight[];
  planetary_influences: PlanetaryInfluence[];
  lucky_elements?: LuckyElements;
  moon?: MoonInsight;
  tips?: string[];
}

export interface CityDetails {
  name: string;
  country_code: string;
  latitude: number;
  longitude: number;
  population: number;
  timezone?: string | null;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  limit: number;
  offset: number;
}

export type CountryInfo = CountryReference;

export interface GlossaryItem {
  id: string;
  description: string;
}

export type HouseSystemInfo = AvailableHouseSystem;

export type KeywordEntry = KeywordCollection;

export type LifeAreaDetails = LifeArea;

export type EnhancedPlanetaryPosition = Schemas['EnhancedPlanetaryPosition'];

export interface DignityOverview {
  dignified_planets?: string[];
  debilitated_planets?: string[];
  mutual_receptions?: Array<{
    planet1: string;
    planet2: string;
    reception_type?: string;
    strength?: string;
  }>;
}

export interface SectInfo {
  is_day_chart?: boolean;
  sect?: string | null;
  sect_ruler?: string | null;
  benefic_in_sect?: string | null;
  malefic_out_of_sect?: string | null;
}

export interface TraditionalPointPosition {
  sign: string;
  degree: number;
  absolute_longitude: number;
  house?: number | null;
}

export interface EnhancedPositionsResponse {
  positions: EnhancedPlanetaryPosition[];
  dignity_overview?: DignityOverview;
  sect_info?: SectInfo;
  traditional_points?: Record<string, TraditionalPointPosition>;
  [key: string]: unknown;
}

export type EnhancedAspect = Schemas['EnhancedAspect'];

export interface AspectsResponse {
  aspects: Aspect[];
}

export interface EnhancedAspectsResponse {
  aspects: EnhancedAspect[];
  reception_summary?: Record<string, unknown>;
  strongest_aspects?: Array<Record<string, unknown>>;
  mutual_receptions?: Array<Record<string, unknown>>;
  sect_overview?: Record<string, unknown>;
  [key: string]: unknown;
}

export interface HouseCuspsResponse {
  house_cusps: HouseCusp[];
}

export type GlobalPositionsResponse = PlanetaryPositionsResponse;

export interface NextAspectInfo {
  planet: string;
  aspect_type: string;
  hours_until: number;
  exact_time: string;
}

export interface PhaseInfo {
  phase_name: string;
  illumination_percent: number;
  moon_age_days: number;
  elongation_deg?: number;
  increasing_light?: boolean;
  void_of_course?: boolean;
  next_aspect?: NextAspectInfo | null;
}

export interface ElectionalGuidance {
  favorable_for?: string[];
  avoid_for?: string[];
  timing_quality?: string;
}

export interface LunarTriplicityDetails {
  is_in_triplicity?: boolean;
  ruler_primary?: string | null;
  ruler_secondary?: string | null;
  ruler_participant?: string | null;
  active_ruler?: string | null;
}

export interface LunarDignities {
  current_sign?: string;
  domicile?: boolean;
  exaltation?: boolean;
  exile?: boolean;
  fall?: boolean;
  triplicity?: LunarTriplicityDetails | null;
  term?: string | null;
  decan?: string | null;
  dignity_strength?: string | null;
}

export interface LunarNextSignChange {
  hours_until?: number;
  next_sign?: string;
  dignity_change?: string | null;
  timing_improvement?: string | null;
}

export interface TraditionalTiming {
  lunar_mansion?: string | null;
  mansion_number?: number | null;
  mansion_nature?: string | null;
  best_activities?: string[];
}

export interface TimingWindow {
  window_start: string;
  window_end: string;
  duration_hours: number;
  trigger: string;
  quality: string;
  best_for?: string[];
}

export interface EnhancedLunarMetricsResponse {
  phase_info: PhaseInfo;
  void_of_course: boolean;
  void_until?: string | null;
  void_duration_hours?: number | null;
  traditional_phase_meaning?: string;
  electional_guidance?: ElectionalGuidance;
  lunar_dignities?: LunarDignities;
  next_sign_change?: LunarNextSignChange;
  traditional_timing?: TraditionalTiming;
  upcoming_windows?: TimingWindow[];
  [key: string]: unknown;
}

export type CurrentMomentResponse = Subject;

