import { useState } from 'react';
import { UserData } from '../App';
import { Users, MessageCircle, TrendingUp, Award, BarChart3 } from 'lucide-react';

interface CommunityMotivationProps {
  userData: UserData;
  onComplete: () => void;
}

interface Peer {
  id: number;
  name: string;
  avatar: string;
  progress: number;
  specialty: string;
}

export function CommunityMotivation({ userData, onComplete }: CommunityMotivationProps) {
  const [selectedPoll, setSelectedPoll] = useState<number | null>(null);
  const [showChatModal, setShowChatModal] = useState(false);
  const [pollVotes, setPollVotes] = useState([45, 30, 25]);

  const peers: Peer[] = [
    { id: 1, name: 'Sarah Chen', avatar: '👩‍💼', progress: 54, specialty: 'Data Science' },
    { id: 2, name: 'Marcus Johnson', avatar: '👨‍💻', progress: 48, specialty: 'Analytics' },
    { id: 3, name: 'Priya Sharma', avatar: '👩‍🔬', progress: 51, specialty: 'ML Engineering' }
  ];

  const pollOptions = [
    'Building dashboards for my team',
    'Analyzing customer behavior',
    'Career transition project'
  ];

  const handlePollVote = (index: number) => {
    if (selectedPoll !== null) return;
    setSelectedPoll(index);
    
    const newVotes = [...pollVotes];
    newVotes[index] += 1;
    setPollVotes(newVotes);
  };

  const totalVotes = pollVotes.reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen px-4 pt-24 pb-12">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 animate-fade-in">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-[#007BFF] to-[#00C9A7] rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              You're Not Alone!
            </h2>
            <p className="text-gray-600">
              Connect with learners on similar journeys
            </p>
          </div>

          {/* Matched Peers */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-[#007BFF]" />
              Your Learning Matches
            </h3>
            <div className="space-y-3">
              {peers.map((peer) => (
                <div
                  key={peer.id}
                  className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl hover:shadow-md transition-shadow cursor-pointer"
                >
                  <div className="text-4xl">{peer.avatar}</div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{peer.name}</p>
                    <p className="text-sm text-gray-600">{peer.specialty}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden max-w-[120px]">
                        <div
                          className="h-full bg-gradient-to-r from-[#007BFF] to-[#00C9A7]"
                          style={{ width: `${peer.progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-500">{peer.progress}%</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowChatModal(true)}
                    className="p-2 bg-white rounded-lg hover:bg-[#007BFF] hover:text-white transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Community Poll */}
          <div className="mb-8 p-6 bg-purple-50 border border-purple-200 rounded-xl">
            <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-purple-600" />
              Quick Poll
            </h3>
            <p className="text-sm text-gray-700 mb-4">
              How are you applying what you've learned?
            </p>
            <div className="space-y-3">
              {pollOptions.map((option, index) => {
                const percentage = Math.round((pollVotes[index] / totalVotes) * 100);
                const isSelected = selectedPoll === index;
                
                return (
                  <button
                    key={index}
                    onClick={() => handlePollVote(index)}
                    disabled={selectedPoll !== null}
                    className={`w-full text-left p-3 rounded-lg border-2 transition-all relative overflow-hidden ${
                      isSelected
                        ? 'border-purple-500 bg-white'
                        : selectedPoll !== null
                        ? 'border-purple-200 bg-white cursor-not-allowed'
                        : 'border-purple-200 bg-white hover:border-purple-400'
                    }`}
                  >
                    <div
                      className="absolute inset-0 bg-purple-100 transition-all duration-700"
                      style={{
                        width: selectedPoll !== null ? `${percentage}%` : '0%',
                        opacity: 0.5
                      }}
                    />
                    <div className="relative flex items-center justify-between">
                      <span className="text-sm text-gray-800">{option}</span>
                      {selectedPoll !== null && (
                        <span className="text-sm font-medium text-purple-700">
                          {percentage}%
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
            {selectedPoll !== null && (
              <p className="text-xs text-gray-600 mt-3 animate-fade-in">
                {totalVotes} learners have voted
              </p>
            )}
          </div>

          {/* Motivation Visualization */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              Your Impact & Progress
            </h3>
            
            {/* Skill Tree */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 mb-4">
              <p className="text-sm font-medium text-gray-700 mb-3">
                Skills Unlocked by Continuing:
              </p>
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-2">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-xs text-gray-600">Data Viz</p>
                </div>
                <div className="w-8 h-0.5 bg-green-300" />
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-2">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-xs text-gray-600">ML Basics</p>
                </div>
                <div className="w-8 h-0.5 bg-gray-300" />
                <div className="text-center opacity-50">
                  <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center mb-2">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-xs text-gray-600">Deep Learning</p>
                </div>
              </div>
              <p className="text-sm text-center text-gray-700">
                <span className="font-medium text-green-700">+15% job-relevant skills</span> when you complete this module
              </p>
            </div>

            {/* Completion Projection */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <p className="text-sm text-gray-700 mb-2">
                At your current pace (3 hrs/week):
              </p>
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#007BFF] to-[#00C9A7] w-[91%]" />
                  </div>
                </div>
                <span className="text-2xl font-bold text-[#007BFF]">91%</span>
              </div>
              <p className="text-xs text-gray-600 mt-2">
                Completion probability if you continue
              </p>
            </div>
          </div>

          {/* Encouragement */}
          <div className="mb-6 p-4 bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-xl">
            <p className="text-sm text-gray-800">
              <span className="font-medium">You're doing great, {userData.name}!</span> Many learners like you have successfully transitioned careers using these exact skills. You're {100 - userData.courseProgress}% away from reaching your goals.
            </p>
          </div>

          {/* Badge Earned */}
          <div className="mb-6 text-center">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-100 to-amber-100 px-6 py-3 rounded-full border-2 border-yellow-300">
              <Award className="w-6 h-6 text-yellow-600" />
              <span className="font-medium text-yellow-900">Bridge Master Badge Earned!</span>
            </div>
          </div>

          <button
            onClick={onComplete}
            className="w-full bg-[#007BFF] text-white py-4 rounded-xl font-medium hover:bg-[#0056b3] transition-colors duration-200 shadow-md"
          >
            Complete Bridge
          </button>
        </div>
      </div>

      {/* Chat Modal */}
      {showChatModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto animate-slide-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Study Group Chat</h3>
              <button
                onClick={() => setShowChatModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4 mb-4">
              <div className="flex gap-3">
                <div className="text-2xl">👩‍💼</div>
                <div className="flex-1 bg-gray-100 rounded-lg p-3">
                  <p className="text-sm font-medium text-gray-800">Sarah Chen</p>
                  <p className="text-sm text-gray-600">Hey everyone! Just finished the stats module. Anyone want to do a study session?</p>
                  <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
                </div>
              </div>
              
              <div className="flex gap-3">
                <div className="text-2xl">👨‍💻</div>
                <div className="flex-1 bg-gray-100 rounded-lg p-3">
                  <p className="text-sm font-medium text-gray-800">Marcus Johnson</p>
                  <p className="text-sm text-gray-600">I'm in! The visualization section was tricky for me.</p>
                  <p className="text-xs text-gray-500 mt-1">1 hour ago</p>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#007BFF]"
              />
              <button className="px-6 py-2 bg-[#007BFF] text-white rounded-lg hover:bg-[#0056b3] transition-colors">
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
