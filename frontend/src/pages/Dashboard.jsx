import React, { useState } from 'react';
import { Flame, BookOpen, Award, Target, ChevronRight } from 'lucide-react';

const Dashboard = () => {
  const [showGoalPopup, setShowGoalPopup] = useState(true);

  // Example data
  const enrolledCourses = [
    { name: 'Full Stack Web Development', progress: 75, color: 'bg-purple-500' },
    { name: 'Data Structures & Algorithms', progress: 40, color: 'bg-indigo-500' }
  ];

  return (
    <div className="min-h-screen bg-darkBg text-white p-4 md:p-8 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-purple-600/20 rounded-full mix-blend-screen filter blur-[150px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10 animate-fade-in">
        <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold">Welcome back, <span className="text-gradient">Student</span>!</h1>
            <a href="/" className="btn-outline text-sm shadow-sm py-2 px-4">Logout</a>
        </div>
        
        {/* Top Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { title: 'Streak', value: '5 Days', icon: <Flame className="text-orange-500" size={32}/> },
            { title: 'Enrolled', value: '3 Courses', icon: <BookOpen className="text-blue-500" size={32}/> },
            { title: 'Certificates', value: '1 Earned', icon: <Award className="text-yellow-500" size={32}/> },
            { title: 'Practice Score', value: '850 pts', icon: <Target className="text-green-500" size={32}/> },
          ].map((w, i) => (
            <div key={i} className="glass-card p-6 flex items-center justify-between" style={{animationDelay: `${i*0.1}s`}}>
              <div>
                <p className="text-gray-400 text-sm mb-1">{w.title}</p>
                <h3 className="text-2xl font-bold">{w.value}</h3>
              </div>
              <div className="p-3 bg-white/5 rounded-full">{w.icon}</div>
            </div>
          ))}
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Progress Section */}
            <div className="glass-card p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">Your Progress</h2>
              {enrolledCourses.map((c, i) => (
                <div key={i} className="mb-6 last:mb-0">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium">{c.name}</span>
                    <span className="text-purple-400 font-bold">{c.progress}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2.5 overflow-hidden">
                    <div className={`${c.color} h-2.5 rounded-full transition-all duration-1000 ease-out`} style={{width: `${c.progress}%`}}></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Roadmap Timeline Snippet */}
            <div className="glass-card p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Upcoming Milestones</h2>
                <a href="/roadmap" className="text-purple-400 hover:text-purple-300 text-sm flex items-center">View Full <ChevronRight size={16}/></a>
              </div>
              <div className="border-l-2 border-white/10 ml-4 space-y-6">
                <div className="relative pl-6">
                  <div className="absolute w-3 h-3 bg-green-500 rounded-full left-[-7px] top-1.5 shadow-[0_0_10px_#22c55e]"></div>
                  <p className="font-medium text-gray-300">Complete React Hooks Module</p>
                </div>
                <div className="relative pl-6">
                  <div className="absolute w-3 h-3 bg-purple-500 rounded-full left-[-7px] top-1.5 animate-pulse"></div>
                  <p className="font-medium text-white">Build E-commerce Project</p>
                </div>
                <div className="relative pl-6">
                  <div className="absolute w-3 h-3 bg-white/20 rounded-full left-[-7px] top-1.5 "></div>
                  <p className="font-medium text-gray-500">Ace Backend Assignment</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
             {/* Action Card */}
            <div className="glass-card p-8 bg-gradient-to-br from-purple-900/40 to-indigo-900/40 border-purple-500/30 text-center lg:text-left">
              <h3 className="text-xl font-bold mb-3">Stuck or confused?</h3>
              <p className="text-gray-300 mb-6 text-sm">Chat with your AI Assistant to get personalized advice or update your learning path.</p>
              <button onClick={() => window.location.href='/chatbot'} className="btn-gradient w-full">Ask AI Advisor</button>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Goal Popup */}
      {showGoalPopup && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 animate-fade-in">
          <div className="glass-card p-8 w-[90%] max-w-sm text-center animate-zoom-in">
            <h3 className="text-2xl font-bold mb-2">Set Daily Goal 🎯</h3>
            <p className="text-gray-400 mb-6 text-sm">How much time will you commit today?</p>
            <div className="flex flex-col gap-3">
              {['30 mins', '1 hour', '2 hours'].map(t => (
                <button key={t} onClick={() => setShowGoalPopup(false)} className="bg-white/5 hover:bg-purple-600 border border-white/10 rounded-lg py-3 transition-colors text-white font-medium hover:shadow-[0_0_15px_rgba(138,43,226,0.5)]">{t}</button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
