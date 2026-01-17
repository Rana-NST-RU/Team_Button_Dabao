import { useState } from 'react';
import { UserData } from '../App';
import { User, Mail, Clock, Award, BookOpen, Settings, Bell, Shield } from 'lucide-react';
import { NavBar } from './NavBar';
import { courses } from '../data/courses';

interface ProfilePageProps {
  userData: UserData;
  onNavigate: (page: any) => void;
  onUpdateUser: (userData: UserData) => void;
  onLogout: () => void;
}

export function ProfilePage({ userData, onNavigate, onUpdateUser, onLogout }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'settings' | 'notifications'>('profile');
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: userData.name,
    email: userData.email,
    timeAvailable: userData.timeAvailable
  });

  const enrolledCourses = courses.filter(c => userData.enrolledCourses.includes(c.id));
  const totalProgress = enrolledCourses.reduce((sum, course) => sum + (course.progress || 0), 0) / enrolledCourses.length || 0;

  const handleSave = () => {
    onUpdateUser({
      ...userData,
      name: formData.name,
      email: formData.email,
      timeAvailable: formData.timeAvailable
    });
    setEditMode(false);
  };

  return (
    <div className="min-h-screen bg-[#F0F4F8]">
      <NavBar 
        isAuthenticated={true}
        userData={userData}
        currentPage="profile"
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white text-4xl font-bold">
              {userData.name.charAt(0)}
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-1">{userData.name}</h1>
              <p className="text-gray-600 mb-4">{userData.email}</p>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  <span>{enrolledCourses.length} courses enrolled</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  <span>3 certificates earned</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{userData.timeAvailable} hrs/week available</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setEditMode(!editMode)}
              className="px-6 py-2 bg-[#007BFF] text-white rounded-lg hover:bg-[#0056b3] transition-colors"
            >
              {editMode ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <div className="flex">
              <button
                onClick={() => setActiveTab('profile')}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                  activeTab === 'profile'
                    ? 'text-[#007BFF] border-b-2 border-[#007BFF]'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <User className="w-5 h-5" />
                Profile
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                  activeTab === 'settings'
                    ? 'text-[#007BFF] border-b-2 border-[#007BFF]'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Settings className="w-5 h-5" />
                Settings
              </button>
              <button
                onClick={() => setActiveTab('notifications')}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                  activeTab === 'notifications'
                    ? 'text-[#007BFF] border-b-2 border-[#007BFF]'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Bell className="w-5 h-5" />
                Notifications
              </button>
            </div>
          </div>

          <div className="p-8">
            {activeTab === 'profile' && (
              <div className="space-y-8">
                {/* Personal Information */}
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Personal Information</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name
                      </label>
                      {editMode ? (
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#007BFF]"
                        />
                      ) : (
                        <p className="text-gray-900">{userData.name}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      {editMode ? (
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#007BFF]"
                        />
                      ) : (
                        <p className="text-gray-900">{userData.email}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Weekly Study Time (hours)
                      </label>
                      {editMode ? (
                        <input
                          type="number"
                          value={formData.timeAvailable}
                          onChange={(e) => setFormData({ ...formData, timeAvailable: Number(e.target.value) })}
                          className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#007BFF]"
                          min="1"
                          max="40"
                        />
                      ) : (
                        <p className="text-gray-900">{userData.timeAvailable} hours/week</p>
                      )}
                    </div>
                  </div>
                  {editMode && (
                    <button
                      onClick={handleSave}
                      className="mt-6 px-6 py-2 bg-[#007BFF] text-white rounded-lg hover:bg-[#0056b3] transition-colors"
                    >
                      Save Changes
                    </button>
                  )}
                </div>

                {/* Learning Stats */}
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Learning Statistics</h2>
                  <div className="grid md:grid-cols-4 gap-6">
                    <div className="bg-blue-50 rounded-xl p-6">
                      <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-3">
                        <BookOpen className="w-6 h-6 text-white" />
                      </div>
                      <p className="text-2xl font-bold text-gray-900">{enrolledCourses.length}</p>
                      <p className="text-sm text-gray-600">Active Courses</p>
                    </div>
                    <div className="bg-green-50 rounded-xl p-6">
                      <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-3">
                        <Award className="w-6 h-6 text-white" />
                      </div>
                      <p className="text-2xl font-bold text-gray-900">3</p>
                      <p className="text-sm text-gray-600">Certificates</p>
                    </div>
                    <div className="bg-purple-50 rounded-xl p-6">
                      <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mb-3">
                        <Clock className="w-6 h-6 text-white" />
                      </div>
                      <p className="text-2xl font-bold text-gray-900">28h</p>
                      <p className="text-sm text-gray-600">Total Time</p>
                    </div>
                    <div className="bg-orange-50 rounded-xl p-6">
                      <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-3">
                        <User className="w-6 h-6 text-white" />
                      </div>
                      <p className="text-2xl font-bold text-gray-900">{Math.round(totalProgress)}%</p>
                      <p className="text-sm text-gray-600">Avg Progress</p>
                    </div>
                  </div>
                </div>

                {/* Enrolled Courses */}
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-4">My Courses</h2>
                  <div className="space-y-4">
                    {enrolledCourses.map(course => (
                      <div key={course.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900">{course.title}</h3>
                            <p className="text-sm text-gray-600">by {course.instructor}</p>
                          </div>
                          <button
                            onClick={() => {
                              onNavigate('course-detail');
                              // Would need to pass courseId here in real implementation
                            }}
                            className="px-4 py-2 bg-[#007BFF] text-white rounded-lg hover:bg-[#0056b3] transition-colors text-sm"
                          >
                            Continue
                          </button>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-600">Progress</span>
                            <span className="font-medium text-[#007BFF]">{course.progress}%</span>
                          </div>
                          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-[#007BFF] to-[#00C9A7]"
                              style={{ width: `${course.progress}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Account Settings</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Shield className="w-5 h-5 text-gray-600" />
                        <div>
                          <p className="font-medium text-gray-900">Change Password</p>
                          <p className="text-sm text-gray-600">Update your account password</p>
                        </div>
                      </div>
                      <button className="text-[#007BFF] hover:underline">Change</button>
                    </div>
                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-gray-600" />
                        <div>
                          <p className="font-medium text-gray-900">Email Preferences</p>
                          <p className="text-sm text-gray-600">Manage your email subscriptions</p>
                        </div>
                      </div>
                      <button className="text-[#007BFF] hover:underline">Manage</button>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Learning Preferences</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">Enable AI Bridge</p>
                        <p className="text-sm text-gray-600">Get personalized support during transitions</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#007BFF]"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">Auto-play Videos</p>
                        <p className="text-sm text-gray-600">Automatically start next video</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#007BFF]"></div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Notification Preferences</h2>
                <div className="space-y-4">
                  {[
                    { title: 'Course Updates', desc: 'New lessons and course announcements' },
                    { title: 'Learning Reminders', desc: 'Daily/weekly study reminders' },
                    { title: 'Achievement Notifications', desc: 'Certificates and milestones' },
                    { title: 'Community Messages', desc: 'Messages from study partners' },
                    { title: 'AI Bridge Alerts', desc: 'Personalized learning support notifications' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{item.title}</p>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked={idx < 3} className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#007BFF]"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
