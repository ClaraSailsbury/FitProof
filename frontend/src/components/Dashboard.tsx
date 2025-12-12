import { useEffect } from "react";

type FitProofType = {
  totalScore: number | undefined;
  recordCount: number;
  canDecrypt: boolean;
  decryptTotalScore: () => void;
  refreshTotalScore: () => void;
  isDecrypting: boolean;
  isRefreshing: boolean;
  message: string;
};

export default function Dashboard({ fitProof }: { fitProof: FitProofType }) {
  useEffect(() => {
    fitProof.refreshTotalScore();
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-dark-800/50 backdrop-blur-sm rounded-xl p-6 border border-dark-700">
        <h2 className="text-2xl font-bold text-white mb-4">总成绩</h2>
        <div className="flex items-end space-x-4">
          <div>
            <p className="text-gray-400 text-sm mb-1">累计分数</p>
            <p className="text-4xl font-bold text-white">
              {fitProof.totalScore !== undefined ? fitProof.totalScore : "---"}
            </p>
          </div>
          <div>
            <p className="text-gray-400 text-sm mb-1">打卡次数</p>
            <p className="text-2xl font-semibold text-primary-400">{fitProof.recordCount}</p>
          </div>
        </div>
        <div className="mt-4 flex space-x-4">
          <button
            onClick={fitProof.decryptTotalScore}
            disabled={!fitProof.canDecrypt || fitProof.isDecrypting}
            className="bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-2 px-6 rounded-lg transition-colors"
          >
            {fitProof.isDecrypting ? "解密中..." : "解密总成绩"}
          </button>
          <button
            onClick={fitProof.refreshTotalScore}
            disabled={fitProof.isRefreshing}
            className="bg-dark-700 hover:bg-dark-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-2 px-6 rounded-lg transition-colors"
          >
            {fitProof.isRefreshing ? "刷新中..." : "刷新"}
          </button>
        </div>
      </div>

      {fitProof.message && (
        <div className="bg-dark-800/50 rounded-lg p-4 border border-dark-700">
          <p className="text-gray-300 text-sm">{fitProof.message}</p>
        </div>
      )}

      <div className="bg-dark-800/50 backdrop-blur-sm rounded-xl p-6 border border-dark-700">
        <h3 className="text-xl font-bold text-white mb-4">隐私说明</h3>
        <ul className="space-y-2 text-gray-400 text-sm">
          <li>✅ 单次训练量完全加密，链上不可见</li>
          <li>✅ 只有您可以解密总成绩</li>
          <li>✅ 无法从总成绩反推单次数据</li>
          <li>✅ 所有数据存储在链上，无需中心化服务器</li>
        </ul>
      </div>
    </div>
  );
}



