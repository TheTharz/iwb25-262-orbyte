import React, { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import type { RewardType, RewardTypeInput } from "../../types/rewardTypes";
import { rewardApi } from "../../api/services/rewardApi";
import RewardTypeForm from "../../components/Admin/RewardTypeForm";
import RewardTypeTable from "../../components/Admin/RewardTypeTable";

const RewardTypeAdmin: React.FC = () => {
  const [rewardTypes, setRewardTypes] = useState<RewardType[]>([]);
  const [editingRewardType, setEditingRewardType] = useState<RewardType | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRewardTypes();
  }, []);

  const fetchRewardTypes = async () => {
    try {
      setLoading(true);
      const response = await rewardApi.getRewardTypes();
      setRewardTypes(response.data);
    } catch (err) {
      console.error("Failed to fetch reward types", err);
    } finally {
      setLoading(false);
    }
  };

  // ADD NEW
  const handleAdd = async (newReward: RewardTypeInput) => {
    try {
      const response = await rewardApi.createRewardType(newReward);
      setRewardTypes((prev) => [...prev, response.data]);
      setShowForm(false);
    } catch (err) {
      console.error("Failed to add reward type", err);
    }
  };

  // UPDATE
  const handleUpdate = async (updatedReward: RewardType) => {
    try {
      if (!updatedReward.id) {
        console.error("Cannot update: missing id");
        return;
      }
      const { id, ...payload } = updatedReward; // Remove id from body
      const response = await rewardApi.updateRewardType(id, payload);
      setRewardTypes((prev) =>
        prev.map((rt) => (rt.id === id ? response.data : rt))
      );
      setEditingRewardType(null);
      setShowForm(false);
    } catch (err) {
      console.error("Failed to update reward type", err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this reward type?")) return;
    try {
      await rewardApi.deleteRewardType(id);
      setRewardTypes((prev) => prev.filter((rt) => rt.id !== id));
    } catch (err) {
      console.error("Failed to delete reward type", err);
    }
  };

  const handleEdit = (rewardType: RewardType) => {
    setEditingRewardType(rewardType);
    setShowForm(true);
  };

  const handleCancel = () => {
    setEditingRewardType(null);
    setShowForm(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center">
        <div className="text-center w-full">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500 mx-auto mb-4"></div>
          <p className="text-slate-300">Loading reward types...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full w-full mt-20">
      {/* Header */}
      <div className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">Reward Admin</h1>
          <button
            onClick={() => {
              setEditingRewardType(null);
              setShowForm(true);
            }}
            className="flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-200 shadow-lg"
          >
            <Plus size={20} />
            <span>Add Reward Type</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <RewardTypeTable
          rewardTypes={rewardTypes}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* Modal Form */}
      {showForm && (
        <RewardTypeForm
          rewardType={editingRewardType || undefined}
          onSave={(data) => {
            editingRewardType ? handleUpdate({ ...data, id: editingRewardType.id }) : handleAdd(data);
          }}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
};

export default RewardTypeAdmin;
