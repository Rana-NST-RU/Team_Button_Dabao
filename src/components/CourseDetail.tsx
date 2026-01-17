import { UserData } from '../App';
import { BookOpen, Star, Users, Clock, Award, CheckCircle, Play, FileText, HelpCircle, ChevronRight } from 'lucide-react';
import { courses } from '../data/courses';
import { NavBar } from './NavBar';

interface CourseDetailProps {
  courseId: number;
  isAuthenticated: boolean;
  isEnrolled: boolean;
  onNavigate: (page: any) => void;
  onStartCourse: (courseId: number) => void;
  onContinueCourse: (courseId: number) => void;
  onLogout: () => void;
}

export function CourseDetail({ 
  courseId, 
  isAuthenticated, 
  isEnrolled, 
  onNavigate, 
  onStartCourse, 
  onContinueCourse,
  onLogout 
}: CourseDetailProps) {
  const course = courses.find(c => c.id === courseId);
  
  if (!course) {
    return <div>Course not found</div>;
  }

  const totalLessons = course.modules.reduce((sum, module) => sum + module.lessons.length, 0);
  const completedLessons = course.modules.reduce((sum, module) => 
    sum + module.lessons.filter(l => l.completed).length, 0
  );

  const userData: UserData = {
    name: 'User',
    email: 'user@email.com',
    courseProgress: 0,
    moduleScores: [],
    riskLevel: 'low',
    riskFactors: [],
    timeAvailable: 5,
    struggles: [],
    motivation: 50,
    enrolledCourses: isEnrolled ? [courseId] : []
  };

  const getLessonIcon = (type: string) => {
    switch (type) {
      case 'video': return Play;
      case 'reading': return FileText;
      case 'quiz': return HelpCircle;
      default: return Play;
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F4F8]">
      <NavBar 
        isAuthenticated={isAuthenticated}
        userData={userData}
        currentPage="catalog"
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#007BFF] to-[#00C9A7] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
                  {course.category}
                </span>
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
                  {course.level}
                </span>
              </div>
              <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-xl text-blue-100 mb-6">{course.description}</p>
              
              <div className="flex items-center gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-yellow-300 text-yellow-300" />
                  <span className="font-medium">{course.rating}</span>
                  <span className="text-blue-100">({(course.students / 1000).toFixed(0)}k ratings)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  <span>{(course.students / 1000).toFixed(0)}k students</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                {isEnrolled ? (
                  <button
                    onClick={() => onContinueCourse(courseId)}
                    className="px-8 py-4 bg-white text-[#007BFF] rounded-xl font-medium hover:shadow-lg transition-all"
                  >
                    Continue Learning
                  </button>
                ) : (
                  <button
                    onClick={() => isAuthenticated ? onStartCourse(courseId) : onNavigate('signup')}
                    className="px-8 py-4 bg-white text-[#007BFF] rounded-xl font-medium hover:shadow-lg transition-all"
                  >
                    {isAuthenticated ? 'Enroll Now' : 'Sign Up to Enroll'}
                  </button>
                )}
                {isEnrolled && course.progress !== undefined && (
                  <div className="text-white">
                    <p className="text-sm text-blue-100">Your progress</p>
                    <p className="text-2xl font-bold">{course.progress}%</p>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-6">What you'll learn</h3>
              <ul className="space-y-3">
                {[
                  'Master core concepts and fundamentals',
                  'Build real-world projects from scratch',
                  'Get hands-on practice with exercises',
                  'Earn a professional certificate',
                  'Access AI-powered learning support',
                  'Connect with a community of learners'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-8">
            {/* Course Stats */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Details</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <Clock className="w-6 h-6 text-[#007BFF]" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{course.duration}</p>
                  <p className="text-sm text-gray-600">Duration</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <BookOpen className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{course.modules.length}</p>
                  <p className="text-sm text-gray-600">Modules</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <Play className="w-6 h-6 text-purple-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{totalLessons}</p>
                  <p className="text-sm text-gray-600">Lessons</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <Award className="w-6 h-6 text-orange-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">Yes</p>
                  <p className="text-sm text-gray-600">Certificate</p>
                </div>
              </div>
            </div>

            {/* Course Curriculum */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Curriculum</h2>
              <div className="space-y-4">
                {course.modules.map((module, moduleIndex) => (
                  <div key={module.id} className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="bg-gray-50 p-4 flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            module.completed ? 'bg-green-500' : 'bg-gray-300'
                          }`}>
                            {module.completed ? (
                              <CheckCircle className="w-5 h-5 text-white" />
                            ) : (
                              <span className="text-white font-medium">{moduleIndex + 1}</span>
                            )}
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{module.title}</h3>
                            <p className="text-sm text-gray-600">{module.lessons.length} lessons • {module.duration}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 space-y-2">
                      {module.lessons.map((lesson, lessonIndex) => {
                        const Icon = getLessonIcon(lesson.type);
                        return (
                          <div key={lesson.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg">
                            <Icon className="w-5 h-5 text-gray-400" />
                            <span className="flex-1 text-sm text-gray-700">{lesson.title}</span>
                            <span className="text-xs text-gray-500">{lesson.duration}</span>
                            {lesson.completed && <CheckCircle className="w-4 h-4 text-green-500" />}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Instructor */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Instructor</h2>
              <div className="flex items-start gap-4">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white text-3xl flex-shrink-0">
                  {course.instructor.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{course.instructor}</h3>
                  <p className="text-gray-600 mb-3">Expert {course.category} Instructor</p>
                  <p className="text-gray-700 leading-relaxed">
                    With over 10 years of industry experience and thousands of students worldwide, 
                    our instructor brings real-world expertise and passion for teaching.
                  </p>
                  <div className="flex items-center gap-6 mt-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-yellow-400" />
                      <span>{course.rating} Instructor Rating</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>{(course.students / 1000).toFixed(0)}k Students</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Enroll Card */}
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
              <div className="mb-6">
                <p className="text-3xl font-bold text-gray-900 mb-2">Free</p>
                <p className="text-gray-600">Full access to all course materials</p>
              </div>
              
              {isEnrolled ? (
                <>
                  <button
                    onClick={() => onContinueCourse(courseId)}
                    className="w-full bg-[#007BFF] text-white py-3 rounded-lg font-medium hover:bg-[#0056b3] transition-colors mb-4"
                  >
                    Continue Learning
                  </button>
                  {course.progress !== undefined && (
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Your Progress</span>
                        <span className="font-medium text-[#007BFF]">{course.progress}%</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-[#007BFF] to-[#00C9A7]"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-2">
                        {completedLessons} of {totalLessons} lessons completed
                      </p>
                    </div>
                  )}
                </>
              ) : (
                <button
                  onClick={() => isAuthenticated ? onStartCourse(courseId) : onNavigate('signup')}
                  className="w-full bg-[#007BFF] text-white py-3 rounded-lg font-medium hover:bg-[#0056b3] transition-colors mb-4"
                >
                  {isAuthenticated ? 'Enroll Now - It\'s Free' : 'Sign Up to Enroll'}
                </button>
              )}

              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2 text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Lifetime access
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  AI-powered learning support
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Certificate of completion
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Mobile and desktop access
                </li>
              </ul>
            </div>

            {/* AI Bridge Feature */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-xl p-6">
              <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">AI Transition Bridge</h3>
              <p className="text-sm text-gray-700 mb-4">
                Get personalized support during challenging module transitions. Our AI reduces dropout rates by 35%.
              </p>
              <div className="flex items-center gap-2 text-sm text-purple-700">
                <span>Learn more</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
