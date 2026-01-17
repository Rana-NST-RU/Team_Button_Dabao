import { UserData } from '../App';
import { AlertCircle } from 'lucide-react';

interface ModuleTriggerProps {
  userData: UserData;
  onStart: () => void;
  onSkip: () => void;
}

export function ModuleTrigger({ userData, onStart, onSkip }: ModuleTriggerProps) {
  const isHighRisk = userData.riskLevel === 'high';

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-lg w-full bg-white rounded-2xl shadow-lg p-8 animate-fade-in">
        {/* Progress Ring */}
        <div className="flex justify-center mb-6">
          <div className="relative w-32 h-32">
            <svg className="w-32 h-32 transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="#E5E7EB"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="url(#gradient)"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 56}`}
                strokeDashoffset={`${2 * Math.PI * 56 * (1 - userData.courseProgress / 100)}`}
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#007BFF" />
                  <stop offset="100%" stopColor="#00C9A7" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-gray-800">{userData.courseProgress}%</span>
              <span className="text-xs text-gray-500">Done</span>
            </div>
          </div>
        </div>

        {/* High Risk Alert */}
        {isHighRisk && (
          <div className="mb-6 p-4 bg-orange-50 border border-orange-200 rounded-lg flex items-start gap-3 animate-slide-in">
            <AlertCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-orange-800">
                We've detected potential challenges—let's address them!
              </p>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Bridge to Next Module
          </h1>
          <p className="text-gray-600 mb-1">
            Let's ensure you're ready for what's next!
          </p>
          <p className="text-sm text-gray-500">Estimated time: 10-15 minutes</p>
        </div>

        {/* Module Scores */}
        <div className="mb-8">
          <p className="text-sm text-gray-600 mb-3">Your recent performance:</p>
          <div className="flex gap-2 justify-center">
            {userData.moduleScores.map((score, index) => (
              <div key={index} className="flex-1 text-center">
                <div className="h-20 bg-gray-100 rounded-lg flex items-end justify-center p-2">
                  <div 
                    className="w-full bg-gradient-to-t from-[#007BFF] to-[#00C9A7] rounded transition-all duration-700"
                    style={{ height: `${score}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">Module {index + 1}</p>
                <p className="text-sm font-medium text-gray-700">{score}%</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div className="space-y-3">
          <button
            onClick={onStart}
            className="w-full bg-[#007BFF] text-white py-4 rounded-xl font-medium hover:bg-[#0056b3] transition-colors duration-200 shadow-md hover:shadow-lg"
          >
            Start Bridge
          </button>
          <button
            onClick={onSkip}
            className="w-full bg-gray-100 text-gray-600 py-3 rounded-xl font-medium hover:bg-gray-200 transition-colors duration-200 flex items-center justify-center gap-2"
          >
            <AlertCircle className="w-4 h-4" />
            Skip (Not Recommended)
          </button>
        </div>
      </div>
    </div>
  );
}
