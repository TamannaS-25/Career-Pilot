import React, { useState } from 'react';
import { Bot, Map, Video, Code, FileText, CheckCircle, TrendingUp, Presentation } from 'lucide-react';
import AuthModal from '../components/AuthModal';
import RoadmapModal from '../components/RoadmapModal';

const LandingPage = () => {
  const [showAuth, setShowAuth] = useState(false);
  const [showRoadmap, setShowRoadmap] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState('');

  const features = [
    { icon: <Bot size={24}/>, title: 'AI Chatbot', desc: 'Suggests career domain' },
    { icon: <Map size={24}/>, title: 'Personalized Roadmap', desc: 'Step-by-step career path' },
    { icon: <Video size={24}/>, title: 'Courses', desc: 'Video + Notes' },
    { icon: <Code size={24}/>, title: 'Coding Practice', desc: 'LeetCode-style problems' },
    { icon: <Presentation size={24}/>, title: 'Aptitude Prep', desc: 'Placement preparation' },
    { icon: <FileText size={24}/>, title: 'Resume Builder', desc: 'Generate resume' },
    { icon: <CheckCircle size={24}/>, title: 'Certificate', desc: 'Auto certificate' },
    { icon: <TrendingUp size={24}/>, title: 'Progress Tracking', desc: 'Track course completion' }
  ];

  const domains = ['Web Development', 'Data Science', 'AI/ML', 'Cybersecurity', 'Cloud Computing', 'Android Development'];

  return (
    <div className="relative min-h-screen bg-darkBg text-white overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600 rounded-full mix-blend-screen filter blur-[150px] opacity-30 animate-pulse-slow"></div>
      <div className="absolute top-[40%] right-[-10%] w-[30%] h-[30%] bg-indigo-600 rounded-full mix-blend-screen filter blur-[120px] opacity-20"></div>

      {/* Navbar Minimal */}
      <nav className="flex justify-between items-center px-10 py-6 relative z-10 glass-card mx-8 mt-4">
        <div className="text-2xl font-bold text-gradient">CareerPilot</div>
        <div className="space-x-4">
          <button className="text-gray-300 hover:text-white transition-colors" onClick={() => setShowAuth(true)}>Login</button>
          <button className="btn-gradient" onClick={() => setShowAuth(true)}>Get Started</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-4 py-32 animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight max-w-4xl">
          Your <span className="text-gradient">AI-Powered</span><br/>Career Roadmap Assistant
        </h1>
        <p className="text-xl text-gray-400 mb-10 max-w-2xl">
          Get your personalized learning path, courses, interview prep, and resume — all in one platform.
        </p>
        <div className="flex gap-4">
          <button className="btn-gradient text-lg px-8 py-4" onClick={() => setShowAuth(true)}>Get Started</button>
          <button className="btn-outline text-lg px-8 py-4" onClick={() => document.getElementById('roadmaps').scrollIntoView({behavior: 'smooth'})}>Explore Roadmaps</button>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 px-8 py-20 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto rounded"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div key={i} className="glass-card p-6 flex flex-col items-center text-center animate-fade-in" style={{animationDelay: `${i * 0.1}s`}}>
              <div className="p-4 bg-purple-500/20 rounded-full text-purple-400 mb-4">{f.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Roadmaps Domain Section */}
      <section id="roadmaps" className="relative z-10 px-8 py-20 bg-black/30 w-full">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Explore Domains</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto rounded"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {domains.map((domain, i) => (
                <div key={i} className="glass-card p-8 hover:border-purple-500/50 group cursor-pointer" onClick={() => { setSelectedDomain(domain); setShowRoadmap(true); }}>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-purple-400 transition-colors">{domain}</h3>
                <button className="text-purple-400 font-medium flex items-center gap-2">View Roadmap <TrendingUp size={16}/></button>
                </div>
            ))}
            </div>
        </div>
      </section>

      {/* Floating Chatbot */}
      <button onClick={() => window.location.href='/chatbot'} className="fixed bottom-8 right-8 p-4 bg-purple-600 text-white rounded-full shadow-[0_0_20px_rgba(138,43,226,0.5)] hover:scale-110 transition-transform z-50 animate-pulse-slow">
        <Bot size={32} />
      </button>

      {/* Popups */}
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
      {showRoadmap && <RoadmapModal domain={selectedDomain} onClose={() => setShowRoadmap(false)} />}
    </div>
  );
};
export default LandingPage;
