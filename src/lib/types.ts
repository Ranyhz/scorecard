export type BusinessLine = {
  name: string;
  secSegment: string;
  keyMetrics: string;
  isFirstPrinciple: boolean;
  growthDriver: string;
  useCaseSolved: string;
  advantage: string;
  relativePosition: string;
  quantifiedPosition: string;
};

export type ScorecardMetric = {
  metric: string;
  value: string;
  score: "Very Good" | "Good" | "Average" | "Bad" | "Very Bad";
};

export type ScorecardCategory = {
  name: "profitability" | "managementEffectiveness" | "financialHealth" | "growth" | "valuation" | "analystRatings";
  metrics: ScorecardMetric[];
};

export type ScorecardData = {
  overallScore: number;
  quickBlurb: string;
  categories: ScorecardCategory[];
};

export type CompanyAttributes = {
  [key: string]: string;
};

export type Company = {
  id: string;
  ticker: string;
  companyName: string;
  logoId: string;
  portfolioWeight: number;
  dailyChange: number;
  investmentThesis: string;
  businessLines: BusinessLine[];
  scorecardData: ScorecardData;
  attributes: CompanyAttributes;
};
