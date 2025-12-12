import { useState } from "react";

type FitProofType = {
  canSubmit: boolean;
  submitWorkout: (value: number, type: number) => void;
  isSubmitting: boolean;
  message: string;
};

const workoutTypes = [
  { id: 'pushups', icon: '🤸', label: 'Push-ups', unit: 'times', min: 1, max: 500 },
  { id: 'running', icon: '🏃', label: 'Running', unit: 'minutes', min: 1, max: 300 },
  { id: 'cycling', icon: '🚴', label: 'Cycling', unit: 'minutes', min: 1, max: 300 },
  { id: 'weights', icon: '🏋️', label: 'Strength Training', unit: 'times', min: 1, max: 200 },
];

export default function CheckIn({ fitProof }: { fitProof: FitProofType }) {
  const [workoutValue, setWorkoutValue] = useState<string>("");
  const [selectedType, setSelectedType] = useState(workoutTypes[0]);

  const handleSubmit = () => {
    const value = Number.parseInt(workoutValue);
    if (isNaN(value) || value <= 0 || value > 10000) {
      alert("Please enter a number between 1-10000");
      return;
    }
    // Workout type mapping: 0=Push-ups, 1=Running, 2=Cycling, 3=Strength Training
    const typeMap: Record<string, number> = {
      'pushups': 0,
      'running': 1,
      'cycling': 2,
      'weights': 3,
    };
    const workoutType = typeMap[selectedType.id] || 0;
    fitProof.submitWorkout(value, workoutType);
    setWorkoutValue("");
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-white via-electric-purple to-neon-blue bg-clip-text text-transparent">
          Check In Today
        </h1>
        <p className="text-gray-400">Record your workout while protecting your privacy</p>
      </div>

      {/* Workout Type Selection */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {workoutTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => setSelectedType(type)}
            className={`group relative p-6 rounded-2xl border-2 transition-all duration-300 ${
              selectedType.id === type.id
                ? 'bg-gradient-to-br from-electric-purple/20 to-neon-blue/20 border-electric-purple shadow-[0_0_30px_rgba(181,55,255,0.3)]'
                : 'bg-dark-800/50 border-dark-600 hover:border-electric-purple/50'
            }`}
          >
            <div className={`text-5xl mb-3 transition-transform duration-300 ${
              selectedType.id === type.id ? 'scale-110' : 'group-hover:scale-110'
            }`}>
              {type.icon}
            </div>
            <div className="font-semibold text-white">{type.label}</div>
            <div className="text-xs text-gray-500">{type.unit}</div>
          </button>
        ))}
      </div>

      {/* Input Section */}
      <div className="max-w-2xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-dark-800/80 to-dark-700/80 p-8 border border-electric-purple/30">
          <div className="absolute top-0 right-0 w-48 h-48 bg-electric-purple/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-neon-blue/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-400 mb-3">
                Workout Value ({selectedType.unit})
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={workoutValue}
                  onChange={(e) => setWorkoutValue(e.target.value)}
                  min="1"
                  max="10000"
                  className="w-full bg-dark-700/50 border-2 border-electric-purple/30 focus:border-electric-purple rounded-2xl px-6 py-4 text-white text-2xl font-bold focus:outline-none focus:ring-4 focus:ring-electric-purple/20 transition-all duration-300"
                  placeholder="Enter value..."
                />
                <div className="absolute right-6 top-1/2 transform -translate-y-1/2 text-4xl">
                  {selectedType.icon}
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                <span>Min: {selectedType.min}</span>
                <span>Suggested: {Math.floor((selectedType.min + selectedType.max) / 2)}</span>
                <span>Max: {selectedType.max}</span>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={!fitProof.canSubmit || fitProof.isSubmitting || !workoutValue}
              className="group relative w-full px-8 py-5 bg-gradient-to-r from-electric-purple to-neon-blue rounded-2xl font-bold text-white text-lg overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(181,55,255,0.6)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="relative z-10 flex items-center justify-center space-x-3">
                <span>{fitProof.isSubmitting ? '⏳' : '🔒'}</span>
                <span>{fitProof.isSubmitting ? 'Encrypting & Submitting...' : 'Encrypt & Submit'}</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-electric-purple to-neon-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <div className="rounded-2xl bg-dark-800/50 p-6 border border-electric-purple/20">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
            <span>🔐</span>
            <span>Submission Instructions</span>
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start space-x-2 text-sm text-gray-300">
              <span className="text-electric-purple mt-1">▪</span>
              <span>Workout values are encrypted locally before being sent on-chain</span>
            </li>
            <li className="flex items-start space-x-2 text-sm text-gray-300">
              <span className="text-electric-purple mt-1">▪</span>
              <span>Submissions must be at least 1 hour apart</span>
            </li>
            <li className="flex items-start space-x-2 text-sm text-gray-300">
              <span className="text-electric-purple mt-1">▪</span>
              <span>After submission, it will be automatically added to total score</span>
            </li>
            <li className="flex items-start space-x-2 text-sm text-gray-300">
              <span className="text-electric-purple mt-1">▪</span>
              <span>Individual workout values are completely private, only total score can be decrypted</span>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl bg-dark-800/50 p-6 border border-neon-blue/20">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
            <span>💡</span>
            <span>Today's Suggestions</span>
          </h3>
          <div className="space-y-4">
            <div className="p-3 bg-success/10 rounded-lg border border-success/30">
              <div className="flex items-center space-x-2 mb-1">
                <span className="text-success">⭐</span>
                <span className="text-sm font-semibold text-success">Recommended Training</span>
              </div>
              <p className="text-xs text-gray-300">30-60 minutes of cardio or 50-100 reps of strength training</p>
            </div>
            <div className="p-3 bg-warning/10 rounded-lg border border-warning/30">
              <div className="flex items-center space-x-2 mb-1">
                <span className="text-warning">⚠️</span>
                <span className="text-sm font-semibold text-warning">Rest Reminder</span>
              </div>
              <p className="text-xs text-gray-300">Take appropriate rest after consecutive training to avoid overexertion</p>
            </div>
          </div>
        </div>
      </div>

      {/* Message Display */}
      {fitProof.message && (
        <div className="max-w-2xl mx-auto rounded-2xl bg-dark-800/50 backdrop-blur-xl p-6 border border-electric-purple/30 animate-slideIn">
          <div className="flex items-start space-x-3">
            <span className="text-2xl">💬</span>
            <div className="flex-1">
              <div className="font-semibold text-white mb-1">System Message</div>
              <p className="text-gray-300 text-sm leading-relaxed">{fitProof.message}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

