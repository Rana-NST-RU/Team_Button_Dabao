import { useState } from 'react';
import { UserData } from '../App';
import { Check, X } from 'lucide-react';

interface SkillCheckProps {
  userData: UserData;
  onComplete: (correct: number, total: number) => void;
}

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export function SkillCheck({ userData, onComplete }: SkillCheckProps) {
  const questions: Question[] = [
    {
      id: 1,
      question: "In Python, which function is used to read a CSV file into a DataFrame?",
      options: ["read_csv()", "load_csv()", "import_csv()", "get_csv()"],
      correctAnswer: 0,
      explanation: "pandas.read_csv() is the standard function to read CSV files into DataFrames."
    },
    {
      id: 2,
      question: "What does the 'mean()' method calculate in a dataset?",
      options: ["The most frequent value", "The middle value", "The average value", "The total sum"],
      correctAnswer: 2,
      explanation: "The mean() method calculates the average (arithmetic mean) of numerical values."
    },
    {
      id: 3,
      question: "Which of these is a measure of data spread?",
      options: ["Mode", "Median", "Standard deviation", "Mean"],
      correctAnswer: 2,
      explanation: "Standard deviation measures how spread out the values are from the mean."
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>(new Array(questions.length).fill(false));

  const handleAnswerSelect = (index: number) => {
    if (showFeedback) return;
    setSelectedAnswer(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;
    
    setShowFeedback(true);
    const isCorrect = selectedAnswer === questions[currentQuestion].correctAnswer;
    
    if (isCorrect && !answeredQuestions[currentQuestion]) {
      setCorrectCount(prev => prev + 1);
    }
    
    const newAnsweredQuestions = [...answeredQuestions];
    newAnsweredQuestions[currentQuestion] = true;
    setAnsweredQuestions(newAnsweredQuestions);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      onComplete(correctCount + (selectedAnswer === questions[currentQuestion].correctAnswer ? 1 : 0), questions.length);
    }
  };

  const question = questions[currentQuestion];
  const isCorrect = selectedAnswer === question.correctAnswer;

  return (
    <div className="min-h-screen px-4 pt-24 pb-12">
      <div className="max-w-lg mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 animate-fade-in">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Quick Skill Check</h2>
              <span className="text-sm font-medium text-gray-500">
                {currentQuestion + 1} / {questions.length}
              </span>
            </div>
            <p className="text-gray-600 mb-4">
              Let's build your confidence with a few quick questions
            </p>
            
            {/* Question Progress */}
            <div className="flex gap-2">
              {questions.map((_, index) => (
                <div
                  key={index}
                  className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                    index < currentQuestion
                      ? 'bg-green-500'
                      : index === currentQuestion
                      ? 'bg-[#007BFF]'
                      : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Question Card */}
          <div className="mb-6">
            <div className="bg-blue-50 rounded-xl p-6 mb-6">
              <p className="text-lg text-gray-800 font-medium leading-relaxed">
                {question.question}
              </p>
            </div>

            {/* Options */}
            <div className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrectOption = index === question.correctAnswer;
                const showCorrect = showFeedback && isCorrectOption;
                const showIncorrect = showFeedback && isSelected && !isCorrect;

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showFeedback}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                      showCorrect
                        ? 'border-green-500 bg-green-50'
                        : showIncorrect
                        ? 'border-red-500 bg-red-50'
                        : isSelected
                        ? 'border-[#007BFF] bg-blue-50'
                        : 'border-gray-200 bg-white hover:border-[#007BFF] hover:bg-blue-50'
                    } ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-gray-800">{option}</span>
                      {showCorrect && (
                        <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                      {showIncorrect && (
                        <div className="w-6 h-6 rounded-full bg-red-500 flex items-center justify-center flex-shrink-0">
                          <X className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feedback */}
          {showFeedback && (
            <div className={`mb-6 p-4 rounded-xl animate-slide-in ${
              isCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
            }`}>
              <p className={`font-medium mb-2 ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                {isCorrect ? '🎉 Correct!' : '❌ Not quite right'}
              </p>
              <p className="text-sm text-gray-700">{question.explanation}</p>
            </div>
          )}

          {/* Action Button */}
          {!showFeedback ? (
            <button
              onClick={handleSubmitAnswer}
              disabled={selectedAnswer === null}
              className="w-full bg-[#007BFF] text-white py-4 rounded-xl font-medium hover:bg-[#0056b3] transition-colors duration-200 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit Answer
            </button>
          ) : (
            <button
              onClick={handleNextQuestion}
              className="w-full bg-[#007BFF] text-white py-4 rounded-xl font-medium hover:bg-[#0056b3] transition-colors duration-200 shadow-md"
            >
              {currentQuestion < questions.length - 1 ? 'Next Question' : 'Continue to Recap'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
