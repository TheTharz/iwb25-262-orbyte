export type FormularType = "LINEAR" | "EXPONENTIAL" | "PARABOLIC"| "HYPERBOLIC";

export interface RewardType {
  id: string;
  threshold: number;
  timeMultiplier: number;
  distanceMultiplier: number;
  formulaCoefficient: number;
  formularType: FormularType;
  rewardPoints: number;
  isActive: boolean;
  timestamp: number;
}

export type RewardTypeInput = Omit<RewardType, "id">;
