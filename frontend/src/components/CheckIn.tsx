import { useState } from "react";

type FitProofType = {
  canSubmit: boolean;
  submitWorkout: (value: number) => void;
  isSubmitting: boolean;
  message: string;
};

export default function CheckIn({ fitProof }: { fitProof: FitProofType }) {
  const [workoutValue, setWorkoutValue] = useState<string>("");

  const handleSubmit = () => {
    const value = Number.parseInt(workoutValue);
    if (isNaN(value) || value <= 0 || value > 10000) {
      alert("请输入 1-10000 之间的数字");
      return;
    }
    fitProof.submitWorkout(value);
    setWorkoutValue("");
  };

  return (
    <div className="space-y-6">
      <div className="bg-dark-800/50 backdrop-blur-sm rounded-xl p-6 border border-dark-700">
        <h2 className="text-2xl font-bold text-white mb-4">提交训练量</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-gray-400 text-sm mb-2">
              今日训练量（1-10000）
            </label>
            <input
              type="number"
              value={workoutValue}
              onChange={(e) => setWorkoutValue(e.target.value)}
              min="1"
              max="10000"
              className="w-full bg-dark-700 border border-dark-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="例如: 50"
            />
          </div>
          <button
            onClick={handleSubmit}
            disabled={!fitProof.canSubmit || fitProof.isSubmitting || !workoutValue}
            className="w-full bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors"
          >
            {fitProof.isSubmitting ? "提交中..." : "提交训练量"}
          </button>
        </div>
      </div>

      {fitProof.message && (
        <div className="bg-dark-800/50 rounded-lg p-4 border border-dark-700">
          <p className="text-gray-300 text-sm">{fitProof.message}</p>
        </div>
      )}

      <div className="bg-dark-800/50 backdrop-blur-sm rounded-xl p-6 border border-dark-700">
        <h3 className="text-xl font-bold text-white mb-4">提交说明</h3>
        <ul className="space-y-2 text-gray-400 text-sm">
          <li>🔐 训练量会在本地加密后再上链</li>
          <li>⏱️ 两次提交之间需要间隔至少 1 小时</li>
          <li>📊 提交后会自动累加到总成绩</li>
          <li>🔒 单次训练量完全私密，只有总成绩可解密</li>
        </ul>
      </div>
    </div>
  );
}



