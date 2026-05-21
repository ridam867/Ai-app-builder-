import React, { useState } from 'react';
import { Send, Mic, Paperclip } from 'lucide-react';

interface PromptBarProps {
  onSend: (prompt: string) => void;
  isLoading: boolean;
}

export default function PromptBar({ onSend, isLoading }: PromptBarProps) {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onSend(prompt);
      setPrompt('');
    }
  };

  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-3xl px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-[#1a1a1a] border border-gray-700 rounded-2xl p-2 shadow-2xl focus-within:border-blue-500 transition-all"
      >
        <div className="flex items-center gap-2 px-2">
          <button type="button" className="p-2 text-gray-500 hover:text-gray-300">
            <Paperclip size={20} />
          </button>
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask AI to build something... (e.g. 'Build a task manager')"
            className="flex-1 bg-transparent border-none outline-none text-gray-200 py-3 text-base placeholder:text-gray-600"
            disabled={isLoading}
          />
          <button type="button" className="p-2 text-gray-500 hover:text-gray-300">
            <Mic size={20} />
          </button>
          <button
            type="submit"
            disabled={!prompt.trim() || isLoading}
            className="p-2.5 bg-blue-600 text-white rounded-xl disabled:opacity-50 disabled:bg-gray-700 transition-colors"
          >
            <Send size={18} />
          </button>
        </div>
      </form>
    </div>
  );
}
