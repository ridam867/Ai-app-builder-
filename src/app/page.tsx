"use client";

import React, { useState } from 'react';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import Preview from '@/components/Preview';
import PromptBar from '@/components/PromptBar';
import { DEFAULT_FILES } from '@/lib/store';
import { generateAppFromPrompt } from '@/lib/parser';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const [files, setFiles] = useState<Record<string, string>>(DEFAULT_FILES);
  const [activeFile, setActiveFile] = useState('/App.js');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendPrompt = async (prompt: string) => {
    setIsLoading(true);
    try {
      const newFiles = await generateAppFromPrompt(prompt);
      setFiles(newFiles);
      // If /App.js exists in new files, make it active
      if (newFiles['/App.js']) {
        setActiveFile('/App.js');
      } else {
        setActiveFile(Object.keys(newFiles)[0]);
      }
    } catch (error) {
      console.error("Failed to generate app:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#0a0a0a] text-gray-100 overflow-hidden font-sans">
      <Header />

      <main className="flex-1 flex overflow-hidden relative">
        <Sidebar
          files={files}
          activeFile={activeFile}
          onFileSelect={setActiveFile}
        />

        <div className="flex-1 relative flex flex-col min-w-0">
          <Preview files={files} activeFile={activeFile} />

          {isLoading && (
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex flex-col items-center justify-center z-50">
              <div className="bg-[#1a1a1a] p-8 rounded-2xl border border-gray-700 flex flex-col items-center gap-4 shadow-2xl">
                <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-100">Vibe Coding...</h3>
                  <p className="text-sm text-gray-400">Architecting your application</p>
                </div>
              </div>
            </div>
          )}

          <PromptBar onSend={handleSendPrompt} isLoading={isLoading} />
        </div>
      </main>
    </div>
  );
}
