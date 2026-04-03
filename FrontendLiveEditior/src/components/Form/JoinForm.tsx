import React, { useState } from 'react';

interface JoinFormProps {
  onJoin: (name: string) => void;
}

export const JoinForm: React.FC<JoinFormProps> = ({ onJoin }) => {
  const [name, setName] = useState('');

  return (
    <div className="min-h-screen bg-[#0f172a] flex items-center justify-center p-4">
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl shadow-2xl w-full max-w-md transform transition-all hover:scale-[1.01]">
        <h1 className="text-4xl font-extrabold text-white mb-2 tracking-tight">
          Live<span className="text-blue-500">Editor</span>
        </h1>
        <p className="text-slate-400 mb-8 font-medium">Real-time collaboration made simple.</p>
        
        <input 
          autoFocus
          className="w-full bg-slate-900/50 border border-slate-700 text-white p-4 rounded-xl mb-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all placeholder:text-slate-600"
          placeholder="What's your name?"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && name && onJoin(name)}
        />
        <button 
          onClick={() => name && onJoin(name)}
          className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold p-4 rounded-xl shadow-lg shadow-blue-900/20 transition-all flex items-center justify-center gap-2">
          Start Collaborating
        </button>
      </div>
    </div>
  );
};