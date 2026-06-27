import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User } from 'lucide-react';
import axios from 'axios';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hello! I am your AI Career Advisor. How can I help you with your career preparation today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessages = [...messages, { role: 'user', text: input }];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);

    try {
      const apiMessages = newMessages.map(m => ({
        role: m.role === 'ai' ? 'assistant' : 'user',
        content: m.text
      }));

      const response = await axios.post('http://localhost:8000/api/ai/chatbot/', {
        messages: apiMessages
      });

      setMessages([...newMessages, { role: 'ai', text: response.data.reply }]);
    } catch (error) {
      console.error("Chatbot Error:", error);
      setMessages([...newMessages, { role: 'ai', text: "Sorry, I am having trouble connecting to the server. Please try again later." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="min-h-screen bg-darkBg text-white p-4 flex flex-col items-center">
      <div className="w-full max-w-3xl flex-grow flex flex-col mt-8 glass-card overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-800 to-indigo-800 p-4 flex items-center gap-3">
          <Bot size={28} className="text-white"/>
          <h2 className="text-xl font-bold">CareerPilot AI Advisor</h2>
        </div>

        {/* Chat Area */}
        <div className="flex-grow p-6 overflow-y-auto space-y-6" style={{maxHeight: '60vh'}}>
          {messages.map((msg, index) => (
            <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
              <div className={`flex max-w-[80%] gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-purple-600' : 'bg-indigo-600'}`}>
                  {msg.role === 'user' ? <User size={20}/> : <Bot size={20}/>}
                </div>
                <div className={`p-4 rounded-2xl ${msg.role === 'user' ? 'bg-purple-600/20 border border-purple-500/30 rounded-tr-sm' : 'bg-white/5 border border-white/10 rounded-tl-sm'}`}>
                  <p className="text-gray-200 leading-relaxed">{msg.text}</p>
                </div>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start animate-fade-in">
              <div className="flex max-w-[80%] gap-3 flex-row">
                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-indigo-600">
                  <Bot size={20}/>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 rounded-tl-sm flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-black/40 border-t border-white/10">
          <form onSubmit={sendMessage} className="flex gap-2 relative">
            <input 
              type="text" 
              placeholder="Type your message..." 
              value={input} 
              onChange={(e) => setInput(e.target.value)} 
              className="flex-grow bg-white/5 border border-white/10 rounded-full px-6 py-4 pr-12 text-white focus:outline-none focus:border-purple-500 transition-colors"
            />
            <button type="submit" className="absolute right-2 top-2 p-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full hover:scale-105 transition-transform">
              <Send size={20}/>
            </button>
          </form>
        </div>
      </div>

      {messages.length > 5 && (
        <div className="mt-8 animate-fade-in">
          <a href="/roadmap" className="btn-gradient">View Generated Roadmap</a>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
