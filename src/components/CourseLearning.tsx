import { useState } from 'react';
import { Play, FileText, HelpCircle, CheckCircle, ChevronLeft, ChevronRight, X, Menu, Zap, Sparkles } from 'lucide-react';
import { Course } from '../App';
import { ContextBridge } from './ContextBridge';

interface CourseLearningProps {
  course: Course;
  currentModule: number;
  currentLesson: number;
  onModuleComplete: () => void;
  onLessonComplete: (moduleIdx: number, lessonIdx: number) => void;
  onNavigate: (page: any) => void;
  onLessonChange: (moduleIdx: number, lessonIdx: number) => void;
}

export function CourseLearning({
  course,
  currentModule,
  currentLesson,
  onModuleComplete,
  onLessonComplete,
  onNavigate,
  onLessonChange
}: CourseLearningProps) {
  const [showSidebar, setShowSidebar] = useState(true);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [showContextBridge, setShowContextBridge] = useState(false);
  const [pendingLesson, setPendingLesson] = useState<{ moduleIdx: number; lessonIdx: number } | null>(null);

  // Interactive Lesson State
  const [activeSlide, setActiveSlide] = useState(0);
  const [sliderValue, setSliderValue] = useState<number | null>(null);
  const [interactiveAnswer, setInteractiveAnswer] = useState<number | null>(null);
  const [slideCompleted, setSlideCompleted] = useState<Record<number, boolean>>({});

  if (!course || !course.modules[currentModule]) {
    return <div>Course or module not found</div>;
  }

  const module = course.modules[currentModule];
  const lesson = module.lessons[currentLesson];

  // Calculate days since last login (simulated - in real app, use actual date comparison)
  const daysSinceLastLogin = 6; // Simulated for demo - would be: Math.floor((new Date().getTime() - lastLoginDate.getTime()) / (1000 * 60 * 60 * 24))

  // Get previous lesson for context
  const getPreviousLesson = () => {
    if (currentLesson > 0) {
      return module.lessons[currentLesson - 1];
    } else if (currentModule > 0) {
      const prevModule = course.modules[currentModule - 1];
      return prevModule.lessons[prevModule.lessons.length - 1];
    }
    return null;
  };

  const getPreviousModule = () => {
    if (currentModule > 0) {
      return course.modules[currentModule - 1];
    }
    return null;
  };

  const handleLessonClick = (moduleIdx: number, lessonIdx: number) => {
    // Check if user needs context bridge (hasn't logged in for 5+ days)
    if (daysSinceLastLogin >= 5 && (moduleIdx !== currentModule || lessonIdx !== currentLesson)) {
      setPendingLesson({ moduleIdx, lessonIdx });
      setShowContextBridge(true);
    } else {
      onLessonChange(moduleIdx, lessonIdx);
      setQuizAnswer(null);
      setQuizSubmitted(false);
      // Reset interactive state
      setActiveSlide(0);
      setSliderValue(null);
      setInteractiveAnswer(null);
      setSlideCompleted({});
    }
  };

  const handleContextBridgeContinue = () => {
    setShowContextBridge(false);
    if (pendingLesson) {
      onLessonChange(pendingLesson.moduleIdx, pendingLesson.lessonIdx);
      setPendingLesson(null);
      setQuizAnswer(null);
      setQuizSubmitted(false);
    }
  };

  const getLessonIcon = (type: string) => {
    switch (type) {
      case 'video': return Play;
      case 'reading': return FileText;
      case 'quiz': return HelpCircle;
      case 'interactive': return Zap;
      default: return Play;
    }
  };

  const handleNextLesson = () => {
    // Mark current lesson as complete
    onLessonComplete(currentModule, currentLesson);

    if (currentLesson < module.lessons.length - 1) {
      handleLessonClick(currentModule, currentLesson + 1);
    } else if (currentModule < course.modules.length - 1) {
      // Module completed - trigger bridge
      onModuleComplete();
    } else {
      // Course completed
      alert('Congratulations! You\'ve completed the course!');
      onNavigate('dashboard');
    }
  };

  const handlePrevLesson = () => {
    if (currentLesson > 0) {
      onLessonChange(currentModule, currentLesson - 1);
      setQuizAnswer(null);
      setQuizSubmitted(false);
    } else if (currentModule > 0) {
      const prevModule = course.modules[currentModule - 1];
      onLessonChange(currentModule - 1, prevModule.lessons.length - 1);
      setQuizAnswer(null);
      setQuizSubmitted(false);
    }
  };

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    // Auto-mark quiz as complete if correct (optional logic here)
    if (quizAnswer === quizQuestions[0].correct) {
      onLessonComplete(currentModule, currentLesson);
    }
  };

  const quizQuestions = [
    {
      question: "What is the primary purpose of data visualization?",
      options: [
        "To make data look pretty",
        "To communicate insights effectively",
        "To hide data complexity",
        "To replace statistical analysis"
      ],
      correct: 1
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 flex">
      {/* Context Bridge Modal */}
      {showContextBridge && pendingLesson && (
        <ContextBridge
          currentLesson={course.modules[pendingLesson.moduleIdx].lessons[pendingLesson.lessonIdx]}
          previousLesson={getPreviousLesson()}
          previousModule={getPreviousModule()}
          daysSinceLastLogin={daysSinceLastLogin}
          onContinue={handleContextBridgeContinue}
        />
      )}

      {/* Sidebar */}
      <div className={`${showSidebar ? 'w-80' : 'w-0'} bg-white transition-all duration-300 overflow-hidden flex-shrink-0`}>
        <div className="h-full overflow-y-auto">
          <div className="p-6 border-b border-gray-200">
            <button
              onClick={() => onNavigate('dashboard')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
            >
              <ChevronLeft className="w-5 h-5" />
              Back to Dashboard
            </button>
            <h2 className="font-bold text-gray-900 text-lg line-clamp-2">{course.title}</h2>
            <p className="text-sm text-gray-600 mt-1">by {course.instructor}</p>
          </div>

          <div className="p-4">
            {course.modules.map((mod, modIdx) => (
              <div key={mod.id} className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${mod.completed ? 'bg-green-500 text-white' :
                    modIdx === currentModule ? 'bg-[#0056D2] text-white' :
                      'bg-gray-200 text-gray-600'
                    }`}>
                    {mod.completed ? <CheckCircle className="w-4 h-4" /> : modIdx + 1}
                  </div>
                  <h3 className="font-medium text-sm text-gray-900">{mod.title}</h3>
                </div>
                <div className="ml-3 border-l-2 border-gray-200 pl-3 space-y-1">
                  {mod.lessons.map((les, lesIdx) => {
                    const Icon = getLessonIcon(les.type);
                    const isActive = modIdx === currentModule && lesIdx === currentLesson;
                    return (
                      <button
                        key={les.id}
                        onClick={() => handleLessonClick(modIdx, lesIdx)}
                        className={`w-full text-left p-2 rounded-lg flex items-center gap-2 text-sm transition-colors ${isActive ? 'bg-blue-50 text-[#0056D2]' :
                          les.completed ? 'text-gray-600' :
                            'text-gray-500 hover:bg-gray-50'
                          }`}
                      >
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        <span className="flex-1 line-clamp-1">{les.title}</span>
                        {les.completed && <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="bg-gray-800 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowSidebar(!showSidebar)}
              className="p-2 hover:bg-gray-700 rounded-lg"
            >
              {showSidebar ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div>
              <h2 className="font-medium">{lesson.title}</h2>
              <p className="text-sm text-gray-400">
                Module {currentModule + 1}, Lesson {currentLesson + 1} of {module.lessons.length}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevLesson}
              disabled={currentModule === 0 && currentLesson === 0}
              className="p-2 hover:bg-gray-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNextLesson}
              className="p-2 hover:bg-gray-700 rounded-lg"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto bg-gray-900">
          <div className="max-w-4xl mx-auto p-8">
            {lesson.type === 'video' && (
              <div className="bg-black rounded-xl overflow-hidden mb-8 aspect-video flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-20 h-20 bg-[#0056D2] rounded-full flex items-center justify-center mx-auto mb-4 cursor-pointer hover:bg-[#003D99] transition-colors">
                    <Play className="w-10 h-10 ml-1" />
                  </div>
                  <p className="text-lg font-medium">{lesson.title}</p>
                  <p className="text-gray-400">{lesson.duration}</p>
                </div>
              </div>
            )}

            {lesson.type === 'reading' && (
              <div className="bg-white rounded-xl p-8 mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">{lesson.title}</h1>
                <div className="prose max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    This reading material covers essential concepts that will help you understand the fundamentals of data visualization.
                    Data visualization is the graphical representation of information and data using visual elements like charts, graphs, and maps.
                  </p>
                  <h2 className="text-2xl font-semibold text-gray-900 mt-6 mb-3">Key Concepts</h2>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Choose the right visualization type for your data</li>
                    <li>Use color effectively to convey meaning</li>
                    <li>Keep visualizations simple and clear</li>
                    <li>Label axes and provide context</li>
                    <li>Tell a story with your data</li>
                  </ul>
                  <h2 className="text-2xl font-semibold text-gray-900 mt-6 mb-3">Best Practices</h2>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    When creating data visualizations, always consider your audience and the message you want to convey.
                    Start with a clear understanding of what insights you want to communicate, then choose the visualization
                    type that best supports that goal.
                  </p>
                  <div className="bg-blue-50 border-l-4 border-[#0056D2] p-4 my-6">
                    <p className="text-sm font-medium text-gray-900 mb-1">💡 Pro Tip</p>
                    <p className="text-sm text-gray-700">
                      Less is often more in data visualization. Remove unnecessary elements and focus on what matters most.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {lesson.type === 'quiz' && (
              <div className="bg-white rounded-xl p-8 mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{lesson.title}</h1>
                <p className="text-gray-600 mb-8">Test your understanding of the concepts</p>

                {quizQuestions.map((q, idx) => (
                  <div key={idx} className="mb-8">
                    <p className="text-lg font-medium text-gray-900 mb-4">{q.question}</p>
                    <div className="space-y-3">
                      {q.options.map((option, optIdx) => {
                        const isSelected = quizAnswer === optIdx;
                        const isCorrect = optIdx === q.correct;
                        const showCorrect = quizSubmitted && isCorrect;
                        const showIncorrect = quizSubmitted && isSelected && !isCorrect;

                        return (
                          <button
                            key={optIdx}
                            onClick={() => !quizSubmitted && setQuizAnswer(optIdx)}
                            disabled={quizSubmitted}
                            className={`w-full text-left p-4 rounded-lg border-2 transition-colors ${showCorrect ? 'border-green-500 bg-green-50' :
                              showIncorrect ? 'border-red-500 bg-red-50' :
                                isSelected ? 'border-[#0056D2] bg-blue-50' :
                                  'border-gray-200 hover:border-[#0056D2]'
                              } ${quizSubmitted ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-gray-800">{option}</span>
                              {showCorrect && <CheckCircle className="w-5 h-5 text-green-600" />}
                              {showIncorrect && <X className="w-5 h-5 text-red-600" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}

                {quizSubmitted && (
                  <div className={`p-4 rounded-lg mb-6 ${quizAnswer === quizQuestions[0].correct ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
                    }`}>
                    <p className={`font-medium ${quizAnswer === quizQuestions[0].correct ? 'text-green-800' : 'text-red-800'
                      }`}>
                      {quizAnswer === quizQuestions[0].correct ? '🎉 Correct!' : '❌ Not quite right'}
                    </p>
                    <p className="text-sm text-gray-700 mt-1">
                      {quizAnswer === quizQuestions[0].correct
                        ? 'Great job! Data visualization helps communicate insights effectively to stakeholders.'
                        : 'The primary purpose is to communicate insights effectively. Review the reading material for more details.'}
                    </p>
                  </div>
                )}

                {!quizSubmitted && (
                  <button
                    onClick={handleQuizSubmit}
                    disabled={quizAnswer === null}
                    className="px-6 py-3 bg-[#0056D2] text-white rounded-lg hover:bg-[#003D99] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Submit Answer
                  </button>
                )}
              </div>
            )}

            {lesson.type === 'interactive' && lesson.interactionData && (
              <div className="h-full flex flex-col mb-8 animate-fade-in">
                <div className="flex-1 bg-white rounded-xl shadow-sm overflow-hidden flex flex-col md:flex-row min-h-[500px]">
                  {/* Left Side: Concept & Content */}
                  <div className="md:w-1/2 p-8 overflow-y-auto border-r border-gray-100">
                    <div className="mb-6">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold uppercase tracking-wide">
                        <Sparkles className="w-3 h-3" />
                        Interactive Session
                      </span>
                    </div>

                    <h1 className="text-3xl font-bold text-gray-900 mb-6">{lesson.interactionData!.slides[activeSlide].title}</h1>

                    <div className="prose prose-lg text-gray-700">
                      {lesson.interactionData!.slides[activeSlide].content && (
                        <p>{lesson.interactionData!.slides[activeSlide].content}</p>
                      )}
                    </div>

                    {/* Progress Indicator */}
                    <div className="mt-8 flex gap-2">
                      {lesson.interactionData!.slides.map((_, idx) => (
                        <div
                          key={idx}
                          className={`h-1.5 rounded-full flex-1 transition-all duration-300 ${idx <= activeSlide ? 'bg-[#0056D2]' : 'bg-gray-200'
                            }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Right Side: Interaction Area */}
                  <div className="md:w-1/2 p-8 bg-gray-50 flex flex-col justify-center relative">
                    {/* Concept Visual */}
                    {lesson.interactionData!.slides[activeSlide].type === 'concept' && (
                      <div className="flex flex-col items-center justify-center text-center p-8">
                        <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center mb-6 animate-pulse">
                          <Zap className="w-16 h-16 text-[#0056D2]" />
                        </div>
                        <p className="text-gray-600">Explore the concept on the left, then click Continue.</p>
                      </div>
                    )}

                    {/* Slider Interaction */}
                    {lesson.interactionData!.slides[activeSlide].type === 'slider' && (
                      <div className="w-full max-w-md mx-auto bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="mb-8 text-center">
                          <span className="text-5xl font-bold text-[#0056D2]">{sliderValue ?? lesson.interactionData!.slides[activeSlide].sliderDefault}</span>
                          <span className="text-gray-500 ml-2 text-xl">{lesson.interactionData!.slides[activeSlide].sliderLabel}</span>
                        </div>
                        <input
                          type="range"
                          min={lesson.interactionData!.slides[activeSlide].sliderMin}
                          max={lesson.interactionData!.slides[activeSlide].sliderMax}
                          value={sliderValue ?? lesson.interactionData!.slides[activeSlide].sliderDefault}
                          onChange={(e) => {
                            const val = parseInt(e.target.value);
                            setSliderValue(val);
                            if (val !== lesson.interactionData!.slides[activeSlide].sliderDefault) {
                              setSlideCompleted({ ...slideCompleted, [activeSlide]: true });
                            }
                          }}
                          className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#0056D2]"
                        />
                        <div className="flex justify-between mt-2 text-sm text-gray-500">
                          <span>{lesson.interactionData!.slides[activeSlide].sliderMin}</span>
                          <span>{lesson.interactionData!.slides[activeSlide].sliderMax}</span>
                        </div>
                        <p className="text-center text-sm text-gray-500 mt-6 bg-blue-50 p-3 rounded-lg">
                          Adjust the slider to observe the data trend
                        </p>
                      </div>
                    )}

                    {/* Question Interaction */}
                    {lesson.interactionData!.slides[activeSlide].type === 'question' && (
                      <div className="w-full max-w-md mx-auto">
                        <h3 className="font-bold text-gray-900 mb-4 text-lg">{lesson.interactionData!.slides[activeSlide].question}</h3>
                        <div className="space-y-3">
                          {lesson.interactionData!.slides[activeSlide].options?.map((opt, idx) => (
                            <button
                              key={idx}
                              onClick={() => {
                                setInteractiveAnswer(idx);
                                if (idx === lesson.interactionData!.slides[activeSlide].correctAnswer) {
                                  setSlideCompleted({ ...slideCompleted, [activeSlide]: true });
                                }
                              }}
                              className={`w-full p-4 text-left rounded-lg border-2 transition-all group ${interactiveAnswer === idx
                                ? idx === lesson.interactionData!.slides[activeSlide].correctAnswer
                                  ? 'border-green-500 bg-green-50 text-green-900'
                                  : 'border-red-500 bg-red-50 text-red-900'
                                : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-md'
                                }`}
                            >
                              <div className="flex justify-between items-center">
                                <span className="font-medium">{opt}</span>
                                {interactiveAnswer === idx && idx === lesson.interactionData!.slides[activeSlide].correctAnswer && (
                                  <CheckCircle className="w-5 h-5 text-green-600" />
                                )}
                                {interactiveAnswer === idx && idx !== lesson.interactionData!.slides[activeSlide].correctAnswer && (
                                  <X className="w-5 h-5 text-red-500" />
                                )}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Continue Button for Interactive Mode */}
                    <div className="mt-8 flex justify-end">
                      <button
                        onClick={() => {
                          if (activeSlide < (lesson.interactionData!.slides.length || 0) - 1) {
                            setActiveSlide(activeSlide + 1);
                            setSliderValue(null);
                            setInteractiveAnswer(null);
                          } else {
                            handleNextLesson();
                          }
                        }}
                        disabled={
                          (lesson.interactionData!.slides[activeSlide].type !== 'concept') &&
                          !slideCompleted[activeSlide]
                        }
                        className={`px-8 py-3 rounded-full font-bold transition-all transform flex items-center gap-2 ${(lesson.interactionData!.slides[activeSlide].type === 'concept' || slideCompleted[activeSlide])
                          ? 'bg-[#0056D2] text-white hover:bg-[#004494] hover:scale-105 shadow-lg shadow-blue-500/30'
                          : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          }`}
                      >
                        {activeSlide < (lesson.interactionData!.slides.length || 0) - 1 ? 'Continue' : 'Complete Lesson'}
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation (Hidden if interactive) */}
            {(lesson.type !== 'interactive') && (
              <div className="flex justify-between items-center">
                <button
                  onClick={handlePrevLesson}
                  disabled={currentModule === 0 && currentLesson === 0}
                  className="flex items-center gap-2 px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Previous
                </button>
                <button
                  onClick={handleNextLesson}
                  className="flex items-center gap-2 px-6 py-3 bg-[#0056D2] text-white rounded-lg hover:bg-[#003D99] transition-colors"
                >
                  {currentLesson < module.lessons.length - 1 ? 'Next Lesson' :
                    currentModule < course.modules.length - 1 ? 'Complete Module' :
                      'Complete Course'}
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}