import React, { useEffect, useState } from "react";
import { stats } from "../constants/statics";
import type { Stat } from "../types/types";

const NumberDisplay: React.FC = () => {
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0));

  useEffect(() => {
    stats.forEach((stat, i) => {
      let start = 0;
      const end = stat.value;
      const duration = 1500;
      const increment = end / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          start = end;
          clearInterval(timer);
        }
        setCounts((prev) => {
          const updated = [...prev];
          updated[i] = start;
          return updated;
        });
      }, 16);
    });
  }, []);

  const formatValue = (_value: number, stat: Stat, index: number) => {
    if (stat.label === "Open 24/7") return "24/7";
    if (stat.label === "Customer Rating") return counts[index].toFixed(1) + "★";
    if (stat.label === "Avg. Cost") return "Rs." + counts[index].toFixed(2);
    if (stat.suffix) return Math.round(counts[index]) + stat.suffix;
    if (stat.prefix) return stat.prefix + counts[index].toFixed(2);
    return Math.round(counts[index]).toLocaleString();
  };

  return (
    <div className="2xl:absolute bottom-10 left-4 right-4 sm:left-8 sm:right-8 mx-auto w-full max-w-[320px] sm:max-w-[500px] 2xl:max-w-[700px] bg-black/50 backdrop-blur-3xl py-4 sm:py-6 rounded-3xl">
      <div className="flex flex-wrap items-center justify-around gap-4 sm:gap-0 mb-6">
        {stats.slice(0, 4).map((stat, index) => (
          <div key={stat.label} className="flex flex-col items-center text-white w-1/2 sm:w-1/4">
            <span className="text-2xl sm:text-3xl font-bold">
              {formatValue(stat.value, stat, index)}
            </span>
            <span className="text-xs sm:text-sm opacity-80 text-center">{stat.label}</span>
          </div>
        ))}
      </div>
      
      <div className="flex flex-wrap items-center justify-around gap-4 sm:gap-0 border-t border-white/20 pt-4">
        {stats.slice(4).map((stat, index) => (
          <div key={stat.label} className="flex flex-col items-center text-white w-1/2 sm:w-1/4">
            <span className="text-xl sm:text-2xl font-bold text-teal-400">
              {formatValue(stat.value, stat, index + 4)}
            </span>
            <span className="text-xs sm:text-sm opacity-80 text-center">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NumberDisplay;