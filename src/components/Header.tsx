import React from 'react';
import { Sparkles, Share2, Play, Settings } from 'lucide-react';

export default function Header() {
  return (
    <header className="h-14 border-b border-gray-800 bg-[#0d0d0d] flex items-center justify-between px-4">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <Sparkles size={20} className="text-white" />
        </div>
        <h1 className="font-bold text-gray-100 text-lg">Mini AI Studio</h1>
      </div>

      <div className="flex items-center gap-2">
        <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-300 hover:bg-[#1a1a1a] rounded-md transition-colors border border-gray-800">
          <Share2 size={16} />
          Share
        </button>
        <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 rounded-md transition-colors">
          <Play size={16} />
          Deploy
        </button>
        <button className="p-2 text-gray-400 hover:bg-[#1a1a1a] rounded-md transition-colors">
          <Settings size={20} />
        </button>
      </div>
    </header>
  );
}
