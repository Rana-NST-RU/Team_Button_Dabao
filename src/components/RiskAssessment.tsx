import { useState, useEffect } from 'react';
import { UserData } from '../App';
import { AlertTriangle, TrendingDown, Clock, Frown } from 'lucide-react';

interface RiskAssessmentProps {
  userData: UserData;
  onComplete: () => void;
}

export function RiskAssessment({ userData, onComplete }: RiskAssessmentProps) {
  const [analyzing, setAnalyzing] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnalyzing(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'high': return 'border-red-200 bg-red-50';
      case 'medium': return 'border-yellow-200 bg-yellow-50';
      case 'low': return 'border-green-200 bg-green-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  const getRiskTextColor = (level: string) => {
    switch (level) {
      case 'high': return 'text-red-700';
      case 'medium': return 'text-yellow-700';
      case 'low': return 'text-green-700';
      default: return 'text-gray-700';
    }
  };

  const riskIcons = {
    'Academic Prep Gap': TrendingDown,
    'Workload Issues': Clock,
    'Low Motivation': Frown,
  };

  if (analyzing) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="max-w-lg w-full bg-white rounded-2xl shadow-lg p-12 text-center">
          <div className="w-16 h-16 mx-auto mb-6 relative">
            <div className="absolute inset-0 border-4 border-[#007BFF] border-t-transparent rounded-full animate-spin" />
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Analyzing Your Progress...
          </h2>
          <p className="text-gray-600">
            Our AI is reviewing your learning patterns to personalize your experience.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 pt-24 pb-12">
      <div className="max-w-lg mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 animate-fade-in">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Your Learning Insights
            </h2>
            <p className="text-gray-600">
              Based on your progress, here's what we've identified
            </p>
          </div>

          {/* Risk Level Card */}
          <div className={`border-2 rounded-xl p-6 mb-6 ${getRiskColor(userData.riskLevel)}`}>
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-12 h-12 rounded-full ${userData.riskLevel === 'high' ? 'bg-red-100' : 'bg-yellow-100'} flex items-center justify-center`}>
                <AlertTriangle className={`w-6 h-6 ${userData.riskLevel === 'high' ? 'text-red-600' : 'text-yellow-600'}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Risk Level</p>
                <p className={`text-xl font-bold capitalize ${getRiskTextColor(userData.riskLevel)}`}>
                  {userData.riskLevel}
                </p>
              </div>
            </div>

            {/* Risk Factors */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-gray-700 mb-2">Identified Challenges:</p>
              {userData.riskFactors.map((factor, index) => {
                const Icon = riskIcons[factor as keyof typeof riskIcons] || AlertTriangle;
                return (
                  <div key={index} className="flex items-center gap-3 bg-white/60 rounded-lg p-3">
                    <Icon className="w-5 h-5 text-gray-600 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{factor}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Encouraging Message */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
            <p className="text-sm text-blue-800">
              <span className="font-medium">Don't worry, {userData.name}!</span> We're here to help you overcome these challenges. Let's do a quick confidence check to personalize your learning path.
            </p>
          </div>

          {/* Data Visualization */}
          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <p className="text-sm font-medium text-gray-700 mb-3">Motivation Level</p>
            <div className="relative">
              <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-red-400 via-yellow-400 to-green-400 transition-all duration-1000"
                  style={{ width: `${userData.motivation}%` }}
                />
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-500">
                <span>Low</span>
                <span>Medium</span>
                <span>High</span>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-2 text-center">
              Current: {userData.motivation}%
            </p>
          </div>

          <button
            onClick={onComplete}
            className="w-full bg-[#007BFF] text-white py-4 rounded-xl font-medium hover:bg-[#0056b3] transition-colors duration-200 shadow-md"
          >
            Continue to Skill Check
          </button>
        </div>
      </div>
    </div>
  );
}
