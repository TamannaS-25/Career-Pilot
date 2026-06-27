import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Chatbot from './pages/Chatbot';
import Roadmap from './pages/Roadmap';

const Courses = () => <div className="text-white text-center mt-20 text-3xl">Explore Courses</div>;
const Practice = () => <div className="text-white text-center mt-20 text-3xl">Coding & Aptitude Practice</div>;
const ResumeBuilder = () => <div className="text-white text-center mt-20 text-3xl">Resume Builder</div>;

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/chatbot" element={<Chatbot />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/resume" element={<ResumeBuilder />} />
      </Routes>
    </Router>
  );
}

export default App;
