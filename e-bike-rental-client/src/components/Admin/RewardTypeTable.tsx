import React from "react";
import { Edit3, Trash2, CheckCircle, XCircle } from "lucide-react";
import type { RewardType } from "../../types/rewardTypes";

interface RewardTypeTableProps {
  rewardTypes: RewardType[];
  onEdit: (rewardType: RewardType) => void;
  onDelete: (id: string) => void;
}

const RewardTypeTable: React.FC<RewardTypeTableProps> = ({ rewardTypes, onEdit, onDelete }) => {
  return (
    <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-900/50">
            <tr>
              {["ID", "Threshold", "Time Multi", "Distance Multi", "Coefficient", "Formula", "Points", "Status", "Actions"].map(header => (
                <th key={header} className="px-4 py-3 text-left text-sm font-semibold text-slate-300 border-b border-slate-700">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {rewardTypes.map((rt) => (
              <tr key={rt.id} className="hover:bg-slate-700/30 transition-colors">
                <td className="px-4 py-3 text-sm text-slate-300">#{rt.id.slice(-4)}</td>
                <td className="px-4 py-3 text-sm text-white font-medium">{rt.threshold}</td>
                <td className="px-4 py-3 text-sm text-slate-300">{rt.timeMultiplier}x</td>
                <td className="px-4 py-3 text-sm text-slate-300">{rt.distanceMultiplier}x</td>
                <td className="px-4 py-3 text-sm text-slate-300">{rt.formulaCoefficient}</td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    {rt.formularType}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm font-semibold text-cyan-400">{rt.rewardPoints}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center">
                    {rt.isActive ? (
                      <CheckCircle size={16} className="text-green-400 mr-1" />
                    ) : (
                      <XCircle size={16} className="text-red-400 mr-1" />
                    )}
                    <span className={`text-xs font-medium ${rt.isActive ? 'text-green-400' : 'text-red-400'}`}>
                      {rt.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onEdit(rt)}
                      className="p-1.5 text-slate-400 hover:text-cyan-400 hover:bg-cyan-400/10 rounded-lg transition-all"
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      onClick={() => onDelete(rt.id)}
                      className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {rewardTypes.length === 0 && (
              <tr>
                <td colSpan={9} className="px-4 py-8 text-center text-slate-400">
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <XCircle size={48} className="text-slate-600" />
                    <p className="text-lg font-medium">No reward types found</p>
                    <p className="text-sm">Click "Add Reward" to create your first reward type</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RewardTypeTable;