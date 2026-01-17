import { useState } from 'react';
import { UserData } from '../App';
import { Play, ChevronRight, Clock, Book, ThumbsUp, ThumbsDown } from 'lucide-react';

interface PersonalizedRecapProps {
  userData: UserData;
  quizResults: { correct: number; total: number } | null;
  onComplete: () => void;
}

interface RecapItem {
  type: 'text' | 'video' | 'interactive';
  title: string;
  content: string;
  duration?: string;
}

export function PersonalizedRecap({ userData, quizResults, onComplete }: PersonalizedRecapProps) {
  const [currentCard, setCurrentCard] = useState(0);
  const [showExtensionModal, setShowExtensionModal] = useState(false);
  const [extensionRequested, setExtensionRequested] = useState(false);
  const [feedback, setFeedback] = useState<{ [key: number]: 'up' | 'down' | null }>({});

  const recapItems: RecapItem[] = userData.timeAvailable < 5 
    ? [
        {
          type: 'text',
          title: 'Quick Python Recap',
          content: 'Key concepts: Use pandas.read_csv() for data import. Always check data types with .dtypes. Handle missing values with .fillna() or .dropna().',
        },
        {
          type: 'video',
          title: 'Simplified Statistics Overview',
          content: 'Watch this 5-minute recap of mean, median, and standard deviation with practical examples.',
          duration: '5 min'
        }
      ]
    : [
        {
          type: 'text',
          title: 'Comprehensive Python Review',
          content: 'Data handling essentials: Import data with pandas, clean it by handling nulls and duplicates, and explore using describe() and info() methods. Remember: good data preparation is 80% of the work!',
        },
        {
          type: 'video',
          title: 'Statistics Deep Dive',
          content: 'A detailed walkthrough of descriptive statistics, including measures of central tendency and variability.',
          duration: '8 min'
        },
        {
          type: 'interactive',
          title: 'Practice Exercise',
          content: 'Try this interactive coding challenge: Calculate the mean and standard deviation of a sample dataset.',
          duration: '5 min'
        }
      ];

  const handleFeedback = (cardIndex: number, type: 'up' | 'down') => {
    setFeedback(prev => ({ ...prev, [cardIndex]: type }));
  };

  const handleRequestExtension = () => {
    setExtensionRequested(true);
    setShowExtensionModal(false);
  };

  const handleNext = () => {
    if (currentCard < recapItems.length - 1) {
      setCurrentCard(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  const item = recapItems[currentCard];

  return (
    <div className="min-h-screen px-4 pt-24 pb-12">
      <div className="max-w-lg mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 animate-fade-in">
          {/* Header */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Personalized Recap
            </h2>
            <p className="text-gray-600">
              Custom content based on your performance
            </p>
            
            {quizResults && (
              <div className="mt-4 flex items-center gap-2 text-sm">
                <span className="text-gray-600">Quiz Score:</span>
                <span className={`font-medium ${
                  quizResults.correct / quizResults.total >= 0.7 ? 'text-green-600' : 'text-orange-600'
                }`}>
                  {quizResults.correct}/{quizResults.total} ({Math.round(quizResults.correct / quizResults.total * 100)}%)
                </span>
              </div>
            )}
          </div>

          {/* Progress Dots */}
          <div className="flex gap-2 mb-6 justify-center">
            {recapItems.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentCard
                    ? 'w-8 bg-[#007BFF]'
                    : index < currentCard
                    ? 'w-2 bg-green-500'
                    : 'w-2 bg-gray-300'
                }`}
              />
            ))}
          </div>

          {/* Content Card */}
          <div className="mb-6">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 mb-4">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-semibold text-gray-800">
                  {item.title}
                </h3>
                {item.type === 'video' && (
                  <div className="flex items-center gap-1 text-xs text-gray-600 bg-white px-2 py-1 rounded-full">
                    <Clock className="w-3 h-3" />
                    {item.duration}
                  </div>
                )}
              </div>

              {item.type === 'video' && (
                <div className="w-full aspect-video bg-gray-800 rounded-lg mb-4 flex items-center justify-center cursor-pointer hover:bg-gray-700 transition-colors group">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-[#007BFF] rounded-full flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 text-white ml-1" />
                    </div>
                    <p className="text-white text-sm">Click to play video</p>
                  </div>
                </div>
              )}

              {item.type === 'interactive' && (
                <div className="w-full p-6 bg-white rounded-lg mb-4 border-2 border-dashed border-gray-300 flex items-center justify-center">
                  <div className="text-center">
                    <Book className="w-12 h-12 text-[#007BFF] mx-auto mb-2" />
                    <p className="text-gray-600 text-sm">Interactive exercise module</p>
                  </div>
                </div>
              )}

              <p className="text-gray-700 leading-relaxed">
                {item.content}
              </p>
            </div>

            {/* Feedback Buttons */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Was this helpful?</span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleFeedback(currentCard, 'up')}
                  className={`p-2 rounded-lg transition-colors ${
                    feedback[currentCard] === 'up'
                      ? 'bg-green-100 text-green-600'
                      : 'bg-gray-100 text-gray-600 hover:bg-green-50'
                  }`}
                >
                  <ThumbsUp className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleFeedback(currentCard, 'down')}
                  className={`p-2 rounded-lg transition-colors ${
                    feedback[currentCard] === 'down'
                      ? 'bg-red-100 text-red-600'
                      : 'bg-gray-100 text-gray-600 hover:bg-red-50'
                  }`}
                >
                  <ThumbsDown className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Interventions */}
          {!extensionRequested && (
            <div className="mb-6 p-4 bg-purple-50 border border-purple-200 rounded-xl">
              <p className="text-sm text-purple-800 mb-3">
                <span className="font-medium">Need more time?</span> We can help adjust your pace.
              </p>
              <button
                onClick={() => setShowExtensionModal(true)}
                className="text-sm text-[#007BFF] font-medium hover:underline"
              >
                Request +2 Days Extension
              </button>
            </div>
          )}

          {extensionRequested && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl animate-slide-in">
              <p className="text-sm text-green-800">
                ✓ Extension granted! You have 2 extra days for this module.
              </p>
            </div>
          )}

          {/* Navigation */}
          <button
            onClick={handleNext}
            className="w-full bg-[#007BFF] text-white py-4 rounded-xl font-medium hover:bg-[#0056b3] transition-colors duration-200 shadow-md flex items-center justify-center gap-2"
          >
            {currentCard < recapItems.length - 1 ? 'Next Content' : 'Continue to Community'}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Extension Modal */}
      {showExtensionModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full animate-slide-in">
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Request Extension
            </h3>
            <p className="text-gray-600 mb-6">
              We'll add 2 days to your deadline. You can continue at your own pace without penalty.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowExtensionModal(false)}
                className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleRequestExtension}
                className="flex-1 py-3 rounded-xl bg-[#007BFF] text-white font-medium hover:bg-[#0056b3] transition-colors"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
