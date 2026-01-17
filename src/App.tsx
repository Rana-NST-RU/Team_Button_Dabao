import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { SignupPage } from './components/SignupPage';
import { Dashboard } from './components/Dashboard';
import { CourseCatalog } from './components/CourseCatalog';
import { CourseDetail } from './components/CourseDetail';
import { CourseLearning } from './components/CourseLearning';
import { ProfilePage } from './components/ProfilePage';
import { ModuleTrigger } from './components/ModuleTrigger';
import { RiskAssessment } from './components/RiskAssessment';
import { SkillCheck } from './components/SkillCheck';
import { PersonalizedRecap } from './components/PersonalizedRecap';
import { CommunityMotivation } from './components/CommunityMotivation';
import { BridgeCompletion } from './components/BridgeCompletion';
import { ProgressHeader } from './components/ProgressHeader';
import { CourseKnowledgeGraph } from './components/CourseKnowledgeGraph';
import { courses as initialCourses } from './data/courses';

export interface UserData {
  name: string;
  email: string;
  courseProgress: number;
  moduleScores: number[];
  riskLevel: 'low' | 'medium' | 'high';
  riskFactors: string[];
  timeAvailable: number;
  struggles: string[];
  motivation: number;
  enrolledCourses: number[];
  lastLoginDate?: Date;
}

export interface Course {
  id: number;
  title: string;
  instructor: string;
  rating: number;
  students: number;
  duration: string;
  level: string;
  category: string;
  description: string;
  image: string;
  modules: Module[];
  progress?: number;
}

export interface Module {
  id: number;
  title: string;
  duration: string;
  completed: boolean;
  lessons: Lesson[];
}

export interface Lesson {
  id: number;
  title: string;
  type: 'video' | 'reading' | 'quiz' | 'interactive';
  duration: string;
  completed: boolean;
  interactionData?: {
    slides: Array<{
      id: number;
      type: 'concept' | 'question' | 'slider' | 'code';
      title: string;
      content?: string;
      question?: string;
      options?: string[];
      correctAnswer?: number;
      sliderMin?: number;
      sliderMax?: number;
      sliderDefault?: number;
      sliderLabel?: string;
      codeSnippet?: string;
    }>;
  };
}

type Page =
  | 'landing'
  | 'login'
  | 'signup'
  | 'dashboard'
  | 'catalog'
  | 'course-detail'
  | 'course-learning'
  | 'profile'
  | 'bridge-trigger'
  | 'bridge-risk'
  | 'bridge-skill'
  | 'bridge-recap'
  | 'bridge-recap'
  | 'bridge-community'
  | 'bridge-completion'
  | 'knowledge-graph';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<number | null>(null);
  const [currentModule, setCurrentModule] = useState(0);
  const [currentLesson, setCurrentLesson] = useState(0);
  const [bridgeProgress, setBridgeProgress] = useState(0);
  const [quizResults, setQuizResults] = useState<{ correct: number; total: number } | null>(null);
  const [courses, setCourses] = useState<Course[]>(initialCourses);

  const [userData, setUserData] = useState<UserData>({
    name: 'Alex Rodriguez',
    email: 'alex.rodriguez@email.com',
    courseProgress: 52,
    moduleScores: [75, 62, 85],
    riskLevel: 'high',
    riskFactors: ['Academic Prep Gap', 'Workload Issues', 'Low Motivation'],
    timeAvailable: 4,
    struggles: ['difficulty', 'time'],
    motivation: 40,
    enrolledCourses: [1, 3]
  });

  const handleLogin = (email: string, password: string) => {
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleSignup = (name: string, email: string, password: string) => {
    setUserData({ ...userData, name, email });
    setIsAuthenticated(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('landing');
  };

  const handleViewCourse = (courseId: number) => {
    setSelectedCourse(courseId);
    setCurrentPage('course-detail');
  };

  const handleStartCourse = (courseId: number) => {
    if (!userData.enrolledCourses.includes(courseId)) {
      setUserData({
        ...userData,
        enrolledCourses: [...userData.enrolledCourses, courseId]
      });
    }
    setSelectedCourse(courseId);
    setCurrentModule(0);
    setCurrentLesson(0);
    setCurrentPage('course-learning');
  };

  const handleContinueCourse = (courseId: number) => {
    setSelectedCourse(courseId);
    setCurrentPage('course-learning');
  };

  const handleModuleComplete = () => {
    setCurrentPage('bridge-trigger');
  };

  const handleStartBridge = () => {
    setCurrentPage('bridge-risk');
    setBridgeProgress(10);
  };

  const handleSkipBridge = () => {
    setCurrentModule(prev => prev + 1);
    setCurrentLesson(0);
    setCurrentPage('course-learning');
  };

  const handleRiskAssessmentComplete = () => {
    setCurrentPage('bridge-skill');
    setBridgeProgress(30);
  };

  const handleSkillCheckComplete = (correct: number, total: number) => {
    setQuizResults({ correct, total });
    setCurrentPage('bridge-recap');
    setBridgeProgress(50);
  };

  const handleRecapComplete = () => {
    setCurrentPage('bridge-community');
    setBridgeProgress(70);
  };

  const handleCommunityComplete = () => {
    setCurrentPage('bridge-completion');
    setBridgeProgress(100);
  };

  const handleBridgeComplete = () => {
    setCurrentModule(prev => prev + 1);
    setCurrentLesson(0);
    setCurrentPage('course-learning');
  };

  const handleLessonComplete = (courseId: number, moduleIdx: number, lessonIdx: number) => {
    setCourses(prevCourses => {
      return prevCourses.map(course => {
        if (course.id === courseId) {
          const newModules = [...course.modules];
          const newModule = { ...newModules[moduleIdx] };
          const newLessons = [...newModule.lessons];

          // Mark lesson as completed
          newLessons[lessonIdx] = { ...newLessons[lessonIdx], completed: true };
          newModule.lessons = newLessons;

          // Check if module should be completed
          const allLessonsCompleted = newLessons.every(l => l.completed);
          if (allLessonsCompleted) {
            newModule.completed = true;
          }

          newModules[moduleIdx] = newModule;

          return { ...course, modules: newModules };
        }
        return course;
      });
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {currentPage.startsWith('bridge-') && currentPage !== 'bridge-trigger' && (
        <ProgressHeader progress={bridgeProgress} />
      )}

      {currentPage === 'landing' && (
        <LandingPage
          onLogin={() => setCurrentPage('login')}
          onSignup={() => setCurrentPage('signup')}
          onExploreCourses={() => setCurrentPage('catalog')}
        />
      )}

      {currentPage === 'login' && (
        <LoginPage
          onLogin={handleLogin}
          onSignup={() => setCurrentPage('signup')}
          onBack={() => setCurrentPage('landing')}
        />
      )}

      {currentPage === 'signup' && (
        <SignupPage
          onSignup={handleSignup}
          onLogin={() => setCurrentPage('login')}
          onBack={() => setCurrentPage('landing')}
        />
      )}

      {currentPage === 'dashboard' && (
        <Dashboard
          userData={userData}
          onNavigate={setCurrentPage}
          onViewCourse={handleViewCourse}
          onContinueCourse={handleContinueCourse}
          onLogout={handleLogout}
        />
      )}

      {currentPage === 'catalog' && (
        <CourseCatalog
          isAuthenticated={isAuthenticated}
          userData={userData}
          onNavigate={setCurrentPage}
          onViewCourse={handleViewCourse}
          onLogout={handleLogout}
        />
      )}

      {currentPage === 'course-detail' && selectedCourse !== null && (
        <CourseDetail
          courseId={selectedCourse}
          isAuthenticated={isAuthenticated}
          isEnrolled={userData.enrolledCourses.includes(selectedCourse)}
          onNavigate={setCurrentPage}
          onStartCourse={handleStartCourse}
          onContinueCourse={handleContinueCourse}
          onLogout={handleLogout}
        />
      )}

      {currentPage === 'course-learning' && selectedCourse !== null && (
        <CourseLearning
          course={courses.find(c => c.id === selectedCourse)!}
          currentModule={currentModule}
          currentLesson={currentLesson}
          onModuleComplete={handleModuleComplete}
          onLessonComplete={(modIdx, lesIdx) => handleLessonComplete(selectedCourse, modIdx, lesIdx)}
          onNavigate={setCurrentPage}
          onLessonChange={(moduleIdx, lessonIdx) => {
            setCurrentModule(moduleIdx);
            setCurrentLesson(lessonIdx);
          }}
        />
      )}

      {currentPage === 'profile' && (
        <ProfilePage
          userData={userData}
          onNavigate={setCurrentPage}
          onUpdateUser={setUserData}
          onLogout={handleLogout}
        />
      )}

      {currentPage === 'bridge-trigger' && (
        <ModuleTrigger
          userData={userData}
          onStart={handleStartBridge}
          onSkip={handleSkipBridge}
        />
      )}

      {currentPage === 'bridge-risk' && (
        <RiskAssessment
          userData={userData}
          onComplete={handleRiskAssessmentComplete}
        />
      )}

      {currentPage === 'bridge-skill' && (
        <SkillCheck
          userData={userData}
          onComplete={handleSkillCheckComplete}
        />
      )}

      {currentPage === 'bridge-recap' && (
        <PersonalizedRecap
          userData={userData}
          quizResults={quizResults}
          onComplete={handleRecapComplete}
        />
      )}

      {currentPage === 'bridge-community' && (
        <CommunityMotivation
          userData={userData}
          onComplete={handleCommunityComplete}
        />
      )}

      {currentPage === 'bridge-completion' && (
        <BridgeCompletion
          userData={userData}
          quizResults={quizResults}
          onContinue={handleBridgeComplete}
        />
      )}

      {currentPage === 'knowledge-graph' && (
        <CourseKnowledgeGraph
          userData={userData}
          onNavigate={setCurrentPage}
          onClose={() => setCurrentPage('dashboard')}
        />
      )}
    </div>
  );
}