import { Search, ChevronDown, Play, Star, CheckCircle, Users, Award, Globe } from 'lucide-react';

interface LandingPageProps {
  onLogin: () => void;
  onSignup: () => void;
  onExploreCourses: () => void;
}

export function LandingPage({ onLogin, onSignup, onExploreCourses }: LandingPageProps) {
  const categories = [
    'Data Science', 'Business', 'Computer Science', 'Information Technology',
    'Language Learning', 'Health', 'Personal Development', 'Physical Science and Engineering',
    'Social Sciences', 'Arts and Humanities', 'Math and Logic'
  ];

  const partners = ['Stanford', 'Yale', 'Google', 'IBM', 'Meta', 'Duke'];

  const featuredCourses = [
    {
      title: 'Machine Learning Specialization',
      partner: 'Stanford University',
      rating: 4.9,
      reviews: 95000,
      level: 'Beginner',
      type: 'Specialization'
    },
    {
      title: 'Google Data Analytics',
      partner: 'Google',
      rating: 4.8,
      reviews: 120000,
      level: 'Beginner',
      type: 'Professional Certificate'
    },
    {
      title: 'Python for Everybody',
      partner: 'University of Michigan',
      rating: 4.8,
      reviews: 230000,
      level: 'Beginner',
      type: 'Specialization'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <button className="text-2xl font-bold text-[#0056D2]">Coursera</button>
              <button className="hidden md:flex items-center gap-1 text-gray-700 hover:text-[#0056D2] transition-colors">
                Explore
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="hidden lg:flex relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="What do you want to learn?"
                  className="w-[400px] pl-12 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-[#0056D2] text-sm"
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="hidden md:block text-sm text-gray-700 hover:text-[#0056D2] transition-colors">
                For Enterprise
              </button>
              <button 
                onClick={onLogin}
                className="text-sm text-[#0056D2] font-medium hover:underline"
              >
                Log In
              </button>
              <button 
                onClick={onSignup}
                className="bg-[#0056D2] text-white px-5 py-2 rounded text-sm font-medium hover:bg-[#003D99] transition-colors"
              >
                Join for Free
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-[#E3F2FF] py-16">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Learn without limits
              </h1>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                Start, switch, or advance your career with more than 7,000 courses, Professional Certificates, and degrees from world-class universities and companies.
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={onSignup}
                  className="bg-[#0056D2] text-white px-8 py-4 rounded-md font-medium hover:bg-[#003D99] transition-colors shadow-lg"
                >
                  Join for Free
                </button>
                <button 
                  onClick={onExploreCourses}
                  className="border-2 border-[#0056D2] text-[#0056D2] px-8 py-4 rounded-md font-medium hover:bg-[#E3F2FF] transition-colors"
                >
                  Explore Courses
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-lg shadow-2xl p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-[#0056D2] rounded-lg flex items-center justify-center">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg">Machine Learning</h3>
                    <p className="text-sm text-gray-600">Stanford University</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium text-[#0056D2]">78%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#0056D2] w-[78%]" />
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>12 of 15 lessons completed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-12 border-b border-gray-200 bg-white">
        <div className="max-w-[1400px] mx-auto px-6">
          <p className="text-center text-gray-600 mb-8">We collaborate with more than 325 leading universities and companies</p>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-60">
            {partners.map((partner, idx) => (
              <div key={idx} className="text-2xl font-bold text-gray-800">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-[1400px] mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Explore our catalog</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((category, idx) => (
              <button
                key={idx}
                onClick={onExploreCourses}
                className="bg-white border border-gray-200 px-6 py-4 rounded-md text-left hover:border-[#0056D2] hover:shadow-md transition-all"
              >
                <p className="font-medium text-gray-900">{category}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 bg-white">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Most Popular Certificates</h2>
              <p className="text-gray-600">Explore our most popular programs. Start learning with hands-on projects</p>
            </div>
            <button 
              onClick={onExploreCourses}
              className="text-[#0056D2] font-medium hover:underline hidden md:block"
            >
              View all
            </button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course, idx) => (
              <div
                key={idx}
                onClick={onExploreCourses}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
              >
                <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center relative">
                  <Play className="w-16 h-16 text-white opacity-80" />
                  <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded text-xs font-medium text-gray-700">
                    {course.type}
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-xs text-gray-600 mb-2 uppercase font-medium">{course.partner}</p>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-[#0056D2] transition-colors">
                    {course.title}
                  </h3>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-[#FFB800] text-[#FFB800]" />
                      <span className="text-sm font-medium">{course.rating}</span>
                      <span className="text-sm text-gray-500">({(course.reviews / 1000).toFixed(0)}K)</span>
                    </div>
                    <span className="text-xs px-2 py-1 bg-gray-100 rounded">{course.level}</span>
                  </div>
                  <p className="text-sm text-gray-600">Skills you'll gain: Machine Learning, Deep Learning, Python</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Bridge Feature Highlight */}
      <section className="py-16 bg-[#E3F2FF]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#0056D2] text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Award className="w-4 h-4" />
                NEW: AI Transition Bridge
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Personalized Support When You Need It Most
              </h2>
              <p className="text-xl text-gray-700 mb-6 leading-relaxed">
                Our revolutionary AI-powered Transition Bridge feature reduces dropout rates by 35%. Get personalized support during challenging module transitions with adaptive content, community connections, and motivation boosters.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Real-time risk assessment and early intervention',
                  'Personalized content recommendations',
                  'Peer matching and community support',
                  'Progress visualization and motivation tracking'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-[#0056D2] flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button 
                onClick={onSignup}
                className="bg-[#0056D2] text-white px-8 py-4 rounded-md font-medium hover:bg-[#003D99] transition-colors"
              >
                Try It Free
              </button>
            </div>
            <div className="bg-white rounded-lg shadow-xl p-8">
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">1</div>
                  <div>
                    <p className="font-semibold text-gray-900">Risk Detection</p>
                    <p className="text-sm text-gray-600">AI identifies potential challenges</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">2</div>
                  <div>
                    <p className="font-semibold text-gray-900">Personalized Support</p>
                    <p className="text-sm text-gray-600">Custom content and interventions</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-purple-50 rounded-lg">
                  <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">3</div>
                  <div>
                    <p className="font-semibold text-gray-900">Community Connection</p>
                    <p className="text-sm text-gray-600">Match with study partners</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-lg">
                  <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">4</div>
                  <div>
                    <p className="font-semibold text-gray-900">Success & Progress</p>
                    <p className="text-sm text-gray-600">Continue with confidence</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="w-16 h-16 bg-[#E3F2FF] rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-[#0056D2]" />
              </div>
              <p className="text-4xl font-bold text-gray-900 mb-2">124M+</p>
              <p className="text-gray-600">Learners</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-[#E3F2FF] rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-[#0056D2]" />
              </div>
              <p className="text-4xl font-bold text-gray-900 mb-2">7,000+</p>
              <p className="text-gray-600">Courses</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-[#E3F2FF] rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-[#0056D2]" />
              </div>
              <p className="text-4xl font-bold text-gray-900 mb-2">325+</p>
              <p className="text-gray-600">Partners</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0056D2] text-white">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to get started?</h2>
          <p className="text-xl mb-8 text-blue-100">Join millions of learners advancing their careers</p>
          <button 
            onClick={onSignup}
            className="bg-white text-[#0056D2] px-10 py-4 rounded-md font-medium hover:bg-gray-100 transition-colors text-lg shadow-lg"
          >
            Join for Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <p className="text-2xl font-bold text-[#0056D2] mb-4">Coursera</p>
              <p className="text-sm text-gray-600">
                Learn anything, on your schedule
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Coursera</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><button className="hover:text-[#0056D2]">About</button></li>
                <li><button className="hover:text-[#0056D2]">What We Offer</button></li>
                <li><button className="hover:text-[#0056D2]">Leadership</button></li>
                <li><button className="hover:text-[#0056D2]">Careers</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Community</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><button className="hover:text-[#0056D2]">Learners</button></li>
                <li><button className="hover:text-[#0056D2]">Partners</button></li>
                <li><button className="hover:text-[#0056D2]">Beta Testers</button></li>
                <li><button className="hover:text-[#0056D2]">Blog</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">More</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><button className="hover:text-[#0056D2]">Press</button></li>
                <li><button className="hover:text-[#0056D2]">Investors</button></li>
                <li><button className="hover:text-[#0056D2]">Terms</button></li>
                <li><button className="hover:text-[#0056D2]">Privacy</button></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 text-center text-sm text-gray-600">
            <p>&copy; 2026 Coursera Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
