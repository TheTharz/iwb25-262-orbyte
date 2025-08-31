import type { FormularType } from "../types/rewardTypes";

export const FormularTypes: FormularType[] = [
  "LINEAR",
  "EXPONENTIAL", 
  "HYPERBOLIC",
  "PARABOLIC"
];

export const REWARD_CONSTANTS = {
  DEFAULT_THRESHOLD: 0,
  DEFAULT_TIME_MULTIPLIER: 1.0,
  DEFAULT_DISTANCE_MULTIPLIER: 1.0,
  DEFAULT_FORMULA_COEFFICIENT: 1.0,
  DEFAULT_REWARD_POINTS: 0,
  DEFAULT_IS_ACTIVE: true,
  DEFAULT_FORMULAR_TYPE: "LINEAR" as FormularType
};