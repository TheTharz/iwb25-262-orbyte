import type { Stat } from "../types/types";

export const stats: Stat[] = [
  { label: "Bikes Available", value: 42 },
  { label: "Total Bikes", value: 120 },
  { label: "Open 24/7", value: 1, suffix: "24/7" },
  { label: "Happy Riders", value: 987 },
  { label: "Customer Rating", value: 4.8, suffix: "★" },
  { label: "Avg. Ride Duration", value: 25, suffix: " min" },
  { label: "Avg. Cost", value: 350, prefix: "LKR" },
  { label: "CO₂ Saved", value: 2.5, suffix: " tons" },
];