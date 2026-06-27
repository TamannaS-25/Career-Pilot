import React, { useState } from 'react';
import { X } from 'lucide-react';

const AuthModal = ({ onClose }) => {
  const [isLogin, setIsLogin] = useState(false);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 animate-fade-in">
      <div className="glass-card w-full max-w-md p-8 relative animate-zoom-in">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white"><X size={24}/></button>
        <h2 className="text-3xl font-bold mb-6 text-center text-gradient">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
        
        <form className="flex flex-col gap-4">
          {!isLogin && (
            <input type="text" placeholder="Full Name" className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors" />
          )}
          <input type="email" placeholder="Email Address" className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors" />
          <input type="password" placeholder="Password" className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors" />
          {!isLogin && (
            <select className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors appearance-none" style={{backgroundColor: '#19191e'}}>
              <option value="student">Student</option>
              <option value="admin">Admin</option>
            </select>
          )}
          <button type="button" onClick={() => window.location.href='/dashboard'} className="btn-gradient mt-4 w-full">{isLogin ? 'Login' : 'Sign Up'}</button>
        </form>
        
        <p className="text-center text-gray-400 mt-6 text-sm">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button onClick={() => setIsLogin(!isLogin)} className="text-purple-400 hover:text-purple-300 ml-2 font-medium">
            {isLogin ? "Sign up" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthModal;
