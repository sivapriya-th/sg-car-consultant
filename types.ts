export enum WizardStep {
  BUDGET = 1,
  USAGE = 2,
  PASSENGERS = 3,
  FEATURES = 4,
  PARKING_COE = 5,
  RESULTS = 6,
}

export interface WizardData {
  monthlyBudget: number;
  carAge: string;
  fuelType: string;
  usageFrequency: string;
  primaryPurpose: string[];
  drivingEnvironment: string;
  adults: number;
  children: number;
  needsStroller: boolean;
  priorities: string[];
  parkingType: string;
  coeCategory: string;
  considerUsed: boolean;
}

export interface UserProfile {
  budget: string;
  monthlyDepreciation: string;
  usage: string;
  mileage: string;
  occupancy: string;
  preferences: string[];
  propulsion: string;
  homeCharging: boolean;
  condition: string;
  malaysiaDriving: string;
}

export interface CarRecommendation {
  modelName: string;
  reason: string;
  estimatedDepreciation: string;
  fuelAndTax: string;
  pros: string[];
  cons: string[];
}

export interface RecommendationResponse {
  summary: string;
  recommendations: CarRecommendation[];
}