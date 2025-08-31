import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import type { FormularType, RewardType, RewardTypeInput } from "../../types/rewardTypes";
import { FormularTypes } from "../../constants/reward";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

interface RewardTypeFormProps {
  rewardType?: RewardType | null;
  onSave: (rewardType: RewardTypeInput) => void;
  onCancel: () => void;
}

const formulaDescriptions: Record<FormularType, string> = {
  LINEAR: "Points increase linearly with distance: points + coefficient * distance",
  PARABOLIC: "Points increase quadratically with distance: points + coefficient * distance²",
  HYPERBOLIC: "Points decrease with distance: points + coefficient / distance",
  EXPONENTIAL: "Points grow exponentially with distance: points + coefficient * (distance^2.7828)",
};

const RewardTypeForm: React.FC<RewardTypeFormProps> = ({ rewardType, onSave, onCancel }) => {
  const [threshold, setThreshold] = useState(0);
  const [timeMultiplier, setTimeMultiplier] = useState(0);
  const [distanceMultiplier, setDistanceMultiplier] = useState(0);
  const [formulaCoefficient, setFormulaCoefficient] = useState(0);
  const [formularType, setFormularType] = useState<FormularType>("LINEAR");
  const [rewardPoints, setRewardPoints] = useState(0);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (rewardType) {
      setThreshold(rewardType.threshold);
      setTimeMultiplier(rewardType.timeMultiplier);
      setDistanceMultiplier(rewardType.distanceMultiplier);
      setFormulaCoefficient(rewardType.formulaCoefficient);
      setFormularType(rewardType.formularType);
      setRewardPoints(rewardType.rewardPoints);
      setIsActive(rewardType.isActive);
    }
  }, [rewardType]);

  const calculatePoints = (d: number) => {
    if (!isActive) return 0;
    switch (formularType) {
      case "LINEAR":
        return rewardPoints + formulaCoefficient * d;
      case "PARABOLIC":
        return rewardPoints + formulaCoefficient * d * d;
      case "HYPERBOLIC":
        return rewardPoints + formulaCoefficient / (d || 1);
      case "EXPONENTIAL":
        return rewardPoints + formulaCoefficient * Math.pow(d, 2.7828);
      default:
        return 0;
    }
  };

  // Chart Data
  const chartData = {
    labels: Array.from({ length: 11 }, (_, i) => i), // 0km to 10km
    datasets: [
      {
        label: "Reward Points",
        data: Array.from({ length: 11 }, (_, i) => calculatePoints(i)),
        borderColor: "rgba(34, 211, 238, 1)",
        backgroundColor: "rgba(34, 211, 238, 0.2)",
        fill: true,
        tension: 0.3,
      },
    ],
  };

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    onSave({
      threshold,
      timeMultiplier,
      distanceMultiplier,
      formulaCoefficient,
      formularType,
      rewardPoints,
      isActive,
      timestamp: Date.now(),
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-6">
        <h2 className="text-2xl font-bold text-white">
          {rewardType ? "Edit Reward Type" : "Add New Reward Type"}
        </h2>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-slate-300">Threshold</label>
            <input
              type="number"
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-300">Reward Points</label>
            <input
              type="number"
              value={rewardPoints}
              onChange={(e) => setRewardPoints(Number(e.target.value))}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-300">Formula Coefficient</label>
            <input
              type="number"
              step="0.1"
              value={formulaCoefficient}
              onChange={(e) => setFormulaCoefficient(Number(e.target.value))}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-300">Formula Type</label>
            <select
              value={formularType}
              onChange={(e) => setFormularType(e.target.value as FormularType)}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white"
            >
              {FormularTypes.map((ft) => (
                <option key={ft} value={ft}>{ft}</option>
              ))}
            </select>
            <p className="text-xs text-slate-400 mt-1">{formulaDescriptions[formularType]}</p>
          </div>
        </div>

        {/* Active */}
        <div className="flex items-center space-x-3">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="w-4 h-4 text-cyan-500 bg-slate-900 border border-slate-600 rounded"
          />
          <label className="text-sm text-slate-300">Active Status</label>
        </div>

        {/* Chart */}
        <div className="bg-slate-900 p-4 rounded-lg border border-slate-700">
          <h3 className="text-white font-semibold mb-2">Reward Points Visual Preview</h3>
          <Line data={chartData} />
        </div>

        {/* Buttons */}
        <div className="flex justify-end space-x-3 pt-4 border-t border-slate-700">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-slate-400 border border-slate-600 rounded-lg hover:bg-slate-700"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg hover:from-cyan-600 hover:to-blue-600"
          >
            {rewardType ? "Update" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RewardTypeForm;
