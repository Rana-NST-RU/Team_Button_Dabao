import { useState } from 'react';
import { UserData } from '../App';
import { Search, Bell, ChevronDown, User, LogOut, BookOpen, Home } from 'lucide-react';

interface NavBarProps {
  isAuthenticated: boolean;
  userData: UserData;
  currentPage: string;
  onNavigate: (page: any) => void;
  onLogout: () => void;
}

export function NavBar({ isAuthenticated, userData, onNavigate, onLogout }: NavBarProps) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showExploreMenu, setShowExploreMenu] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <button
              onClick={() => onNavigate(isAuthenticated ? 'dashboard' : 'landing')}
              className="text-2xl font-bold text-[#0056D2]"
            >
              Coursera
            </button>
            {isAuthenticated && (
              <>
                <div className="relative">
                  <button
                    onMouseEnter={() => setShowExploreMenu(true)}
                    onMouseLeave={() => setShowExploreMenu(false)}
                    className="hidden md:flex items-center gap-1 text-gray-700 hover:text-[#0056D2] transition-colors"
                  >
                    Explore
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  {showExploreMenu && (
                    <div
                      onMouseEnter={() => setShowExploreMenu(true)}
                      onMouseLeave={() => setShowExploreMenu(false)}
                      className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg py-2 border border-gray-100"
                    >
                      <button
                        onClick={() => {
                          setShowExploreMenu(false);
                          onNavigate('catalog');
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2"
                      >
                        <BookOpen className="w-4 h-4" />
                        All Courses
                      </button>
                      <button
                        onClick={() => {
                          setShowExploreMenu(false);
                          onNavigate('dashboard');
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2"
                      >
                        <Home className="w-4 h-4" />
                        My Dashboard
                      </button>
                    </div>
                  )}
                </div>
                <div className="hidden lg:flex relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="What do you want to learn?"
                    className="w-[400px] pl-12 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-[#0056D2] text-sm"
                  />
                </div>
              </>
            )}
          </div>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <button className="p-2 hover:bg-gray-100 rounded-full relative transition-colors">
                  <Bell className="w-5 h-5 text-gray-700" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#0056D2] rounded-full" />
                </button>
                <div className="relative">
                  <button
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="flex items-center gap-2 hover:bg-gray-100 rounded-full p-1 pr-3 transition-colors"
                  >
                    <div className="w-8 h-8 bg-[#0056D2] rounded-full flex items-center justify-center text-white font-medium text-sm">
                      {userData.name.charAt(0)}
                    </div>
                    <ChevronDown className="w-4 h-4 text-gray-700" />
                  </button>
                  {showProfileMenu && (
                    <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg py-2 border border-gray-100">
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="font-medium text-gray-900 text-sm">{userData.name}</p>
                        <p className="text-xs text-gray-500">{userData.email}</p>
                      </div>
                      <button
                        onClick={() => {
                          setShowProfileMenu(false);
                          onNavigate('dashboard');
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2 text-sm"
                      >
                        <Home className="w-4 h-4" />
                        My Learning
                      </button>
                      <button
                        onClick={() => {
                          setShowProfileMenu(false);
                          onNavigate('profile');
                        }}
                        className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2 text-sm"
                      >
                        <User className="w-4 h-4" />
                        Profile
                      </button>
                      <div className="border-t border-gray-100 my-2" />
                      <button
                        onClick={onLogout}
                        className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2 text-sm text-gray-700"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <button className="hidden md:block text-sm text-gray-700 hover:text-[#0056D2] transition-colors">
                  For Enterprise
                </button>
                <button
                  onClick={() => onNavigate('login')}
                  className="text-sm text-[#0056D2] font-medium hover:underline"
                >
                  Log In
                </button>
                <button
                  onClick={() => onNavigate('signup')}
                  className="bg-[#0056D2] text-white px-5 py-2 rounded text-sm font-medium hover:bg-[#003D99] transition-colors"
                >
                  Join for Free
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}