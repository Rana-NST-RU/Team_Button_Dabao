import { useState, useEffect } from 'react';
import { Brain, Clock, CheckCircle, ArrowRight, Play } from 'lucide-react';
import { Module, Lesson } from '../App';

interface ContextBridgeProps {
  currentLesson: Lesson;
  previousLesson: Lesson | null;
  previousModule: Module | null;
  daysSinceLastLogin: number;
  onContinue: () => void;
}

export function ContextBridge({
  currentLesson,
  previousLesson,
  previousModule,
  daysSinceLastLogin,
  onContinue
}: ContextBridgeProps) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  // Generate recap content based on previous lesson
  const getRecapContent = () => {
    if (!previousLesson) {
      return {
        title: 'Welcome back!',
        summary: 'You\'re about to start a new learning journey. Take your time and don\'t rush through the material. Feel free to revisit previous lessons anytime.',
        keyConcepts: ['Learning Path', 'Pacing', 'Review']
      };
    }

    // Context-specific recaps based on lesson type
    const recapMap: Record<string, { title: string; summary: string; keyConcepts: string[] }> = {
      'What is Data Science?': {
        title: 'Previously: What is Data Science?',
        summary: 'In the previous session, you learned that Data Science is an interdisciplinary field combining statistics, programming, and domain expertise. We explored the data science process flow from asking questions to sharing results, and established that the core goal is extracting actionable insights from raw data.',
        keyConcepts: ['Interdisciplinary Field', 'Data Lifecycle', 'Actionable Insights', 'Domain Expertise']
      },
      'Setting Up Your Environment': {
        title: 'Previously: Setting Up Your Environment',
        summary: 'We set up your development workspace, focusing on the importance of a robust IDE and efficient environment management. You learned how to use package managers like pip or conda to handle dependencies and the significance of virtual environments for project isolation.',
        keyConcepts: ['IDE Configuration', 'Virtual Environments', 'Package Management', 'Dependency Resolution']
      },
      'Python Basics': {
        title: 'Previously: Python Basics',
        summary: 'We covered the foundational building blocks of Python programming. You explored essential concepts including variables, data types, and control structures like loops and conditionals, as well as how to organize logical units using reusable functions.',
        keyConcepts: ['Variables & Types', 'Control Flow', 'Functions', 'Code Modularity']
      },
      'NumPy Fundamentals': {
        title: 'Previously: NumPy Fundamentals',
        summary: 'You mastered the basics of NumPy, focusing on its high-performance array operations. We discussed how broadcasting allows operations on arrays of different shapes and how vectorization significantly speeds up calculations by eliminating explicit loops.',
        keyConcepts: ['N-dimensional Arrays', 'Broadcasting', 'Vectorization', 'Array Indexing']
      },
      'Pandas DataFrames': {
        title: 'Previously: Pandas DataFrames',
        summary: 'We explored Pandas DataFrames as the industry-standard tool for structured data analysis. Key takeaways included methods for filtering and selecting specific data points, as well as techniques for loading data from diverse sources like CSV files and SQL databases.',
        keyConcepts: ['DataFrames & Series', 'Data Selection', 'I/O Operations', 'Data filtering']
      },
      'Descriptive Statistics': {
        title: 'Previously: Descriptive Statistics',
        summary: 'We discussed fundamental statistical measures. You learned how mean, median, and mode describe the central tendency of a dataset, while variance and standard deviation provide crucial insights into data spread and dispersion.',
        keyConcepts: ['Central Tendency', 'Variance & Std Dev', 'Skewness', 'Kurtosis']
      },
      'Probability Basics': {
        title: 'Previously: Probability Basics',
        summary: 'You grasped the core concepts of probability theory, which allows us to quantify uncertainty. We covered conditional probability for updating beliefs based on new evidence and touched upon Bayes\' Theorem as a method for relating prior knowledge to current observations.',
        keyConcepts: ['Probability Theory', 'Conditional Probability', 'Bayes Theorem', 'Uncertainty']
      }
    };

    return recapMap[previousLesson.title] || {
      title: `Previously: ${previousLesson.title}`,
      summary: `You recently completed "${previousLesson.title}". In that lesson, you mastered key concepts that form the foundation for today's topic. You're well-prepared to move forward.`,
      keyConcepts: ['Foundation', 'Prerequisites', 'Continuity']
    };
  };

  const recap = getRecapContent();

  useEffect(() => {
    // Simulate progress animation
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(timer);
  }, []);

  const handleRevealStep = (step: number) => {
    setCurrentStep(step);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0056D2] to-[#0070F0] text-white p-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
              <Brain className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-1">Let's Refresh Your Memory</h2>
              <p className="text-blue-100 text-sm flex items-center gap-2">
                <Clock className="w-4 h-4" />
                It's been {daysSinceLastLogin} day{daysSinceLastLogin !== 1 ? 's' : ''} since your last lesson
              </p>
            </div>
          </div>
          <div className="bg-white/20 rounded-full h-2 overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🎬</span>
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wide font-medium">Previously On...</p>
                <h3 className="text-xl font-bold text-gray-900">{recap.title}</h3>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-6 mb-6">
              <p className="text-sm text-gray-700 mb-4">
                Before we dive into <span className="font-semibold text-[#0056D2]">"{currentLesson.title}"</span>,
                let's quickly recap the key concepts from your last lesson:
              </p>

              <div className="bg-white/50 rounded-lg p-4 border border-blue-100">
                <p className="text-gray-800 leading-relaxed text-lg mb-4">
                  {recap.summary}
                </p>

                <div className="flex flex-wrap gap-2">
                  {recap.keyConcepts.map((concept, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-white border border-blue-200 rounded-full text-xs font-semibold text-blue-700 shadow-sm"
                    >
                      {concept}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {currentStep === 0 && (
              <button
                onClick={() => handleRevealStep(1)}
                className="w-full py-3 border-2 border-[#0056D2] text-[#0056D2] rounded-lg font-medium hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
              >
                <span>Up Next</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            {/* Next Lesson Preview */}
            {currentStep >= 1 && (
              <div className="mb-6 animate-fade-in">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Play className="w-6 h-6 text-white ml-0.5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-green-700 uppercase tracking-wide font-medium mb-1">Coming Up Next</p>
                      <h4 className="font-bold text-gray-900 mb-2">{currentLesson.title}</h4>
                      <p className="text-sm text-gray-700">
                        Now that we've refreshed the basics, you're ready to tackle this next lesson.
                        Let's build on what you already know!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={onContinue}
                disabled={currentStep < 1}
                className={`flex-1 py-4 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${currentStep >= 1
                  ? 'bg-[#0056D2] text-white hover:bg-[#003D99] shadow-lg hover:shadow-xl'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
              >
                <CheckCircle className="w-5 h-5" />
                <span>Got it! Start Lesson</span>
              </button>
            </div>

            {/* Skip Option */}
            <button
              onClick={onContinue}
              className="w-full mt-3 py-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              I remember everything, skip this
            </button>
          </div>
        </div>

        {/* Stats Footer */}
        <div className="bg-gray-50 border-t border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span>Memory refresh in progress</span>
            </div>
            <span className="text-gray-500">
              Refresher Session
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
