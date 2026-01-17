import { useState } from 'react';
import { UserData } from '../App';
import { CheckCircle, Share2, ChevronRight, Star } from 'lucide-react';

interface BridgeCompletionProps {
  userData: UserData;
  quizResults: { correct: number; total: number } | null;
  onContinue: () => void;
}

export function BridgeCompletion({ userData, quizResults, onContinue }: BridgeCompletionProps) {
  const [npsScore, setNpsScore] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleNpsSelect = (score: number) => {
    setNpsScore(score);
    setShowFeedback(true);
  };

  const handleSubmitFeedback = () => {
    setSubmitted(true);
  };

  const improvements = [
    'Improved understanding of 2 key concepts',
    'Matched with 3 study partners',
    'Unlocked progression pathways',
    'Reduced risk factors by 60%'
  ];

  return (
    <div className="min-h-screen px-4 pt-24 pb-12">
      <div className="max-w-lg mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 animate-fade-in text-center">
          {/* Success Animation */}
          <div className="mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-scale-in">
              <CheckCircle className="w-16 h-16 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Bridge Complete! 🎉
            </h2>
            <p className="text-lg text-gray-600">
              Risk Reduced—You're Ready for Module 4
            </p>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-[#007BFF] mb-1">
                {userData.courseProgress + 10}%
              </p>
              <p className="text-sm text-gray-600">Course Progress</p>
            </div>
            <div className="bg-green-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-green-600 mb-1">
                {quizResults ? `${quizResults.correct}/${quizResults.total}` : '3/3'}
              </p>
              <p className="text-sm text-gray-600">Quiz Score</p>
            </div>
          </div>

          {/* Improvements List */}
          <div className="text-left mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              What You Achieved:
            </h3>
            <div className="space-y-3">
              {improvements.map((improvement, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 bg-green-50 rounded-lg animate-slide-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700">{improvement}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certificate Snippet */}
          <div className="mb-8 p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-xl">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Star className="w-6 h-6 text-purple-600" />
              <h3 className="text-lg font-semibold text-gray-800">
                Bridge Master
              </h3>
              <Star className="w-6 h-6 text-purple-600" />
            </div>
            <p className="text-sm text-gray-700 mb-4">
              You've completed the AI-Enhanced Transition Bridge for Module 3-4
            </p>
            <button className="text-sm text-[#007BFF] font-medium hover:underline flex items-center gap-1 mx-auto">
              <Share2 className="w-4 h-4" />
              Share Achievement
            </button>
          </div>

          {/* NPS Survey */}
          {!submitted ? (
            <div className="mb-8 p-6 bg-gray-50 rounded-xl text-left">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                How likely are you to recommend this Bridge feature?
              </h3>
              <div className="flex gap-2 mb-4 flex-wrap justify-center">
                {[...Array(11)].map((_, index) => (
                  <button
                    key={index}
                    onClick={() => handleNpsSelect(index)}
                    className={`w-10 h-10 rounded-lg font-medium transition-all ${
                      npsScore === index
                        ? 'bg-[#007BFF] text-white scale-110'
                        : 'bg-white text-gray-700 hover:bg-blue-50 border-2 border-gray-200'
                    }`}
                  >
                    {index}
                  </button>
                ))}
              </div>
              <div className="flex justify-between text-xs text-gray-500 mb-4">
                <span>Not likely</span>
                <span>Very likely</span>
              </div>

              {showFeedback && (
                <div className="animate-fade-in">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tell us more (optional):
                  </label>
                  <textarea
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    placeholder="What did you like? What could be better?"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#007BFF] resize-none"
                    rows={3}
                  />
                  <button
                    onClick={handleSubmitFeedback}
                    className="mt-3 w-full bg-gray-800 text-white py-2 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    Submit Feedback
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="mb-8 p-6 bg-green-50 border border-green-200 rounded-xl animate-fade-in">
              <p className="text-sm text-green-800">
                ✓ Thank you for your feedback! It helps us improve the learning experience.
              </p>
            </div>
          )}

          {/* Main CTA */}
          <button
            onClick={onContinue}
            className="w-full bg-gradient-to-r from-[#007BFF] to-[#00C9A7] text-white py-4 rounded-xl font-medium hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 text-lg"
          >
            Continue to Next Module
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Secondary Option */}
          <button className="mt-3 w-full text-gray-600 py-2 text-sm hover:text-gray-800 transition-colors">
            Review Bridge Later
          </button>
        </div>
      </div>
    </div>
  );
}
