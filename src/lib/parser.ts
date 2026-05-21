import { MOCK_APP_TEMPLATES, DEFAULT_FILES } from './store';

/**
 * In a real production app, this would call an LLM API (like Gemini or OpenAI).
 * For this prototype, we use keyword matching to demonstrate the flow.
 */
export async function generateAppFromPrompt(prompt: string): Promise<Record<string, string>> {
  // Simulate AI latency
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Real implementation example (pseudo-code):
  /*
  const response = await fetch('/api/generate', {
    method: 'POST',
    body: JSON.stringify({ prompt }),
    headers: { 'Content-Type': 'application/json' }
  });
  const data = await response.json();
  return data.files;
  */

  const lowerPrompt = prompt.toLowerCase();

  // Try to find a mock template that matches the prompt
  for (const [key, files] of Object.entries(MOCK_APP_TEMPLATES)) {
    if (lowerPrompt.includes(key)) {
      return { ...DEFAULT_FILES, ...files };
    }
  }

  // Default dynamic response if no template matches
  return {
    ...DEFAULT_FILES,
    "/App.js": `import React from 'react';

export default function GeneratedApp() {
  return (
    <div className="p-8 flex flex-col items-center justify-center min-h-[400px] text-center">
      <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M2 12h20"/></svg>
      </div>
      <h1 className="text-2xl font-bold text-gray-900">Custom App Generated</h1>
      <p className="mt-2 text-gray-600 max-w-sm">
        I've created a prototype based on your prompt: "${prompt}"
      </p>
      <button className="mt-8 px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
        Get Started
      </button>
    </div>
  );
}`
  };
}

export function parseAIResponse(response: string): Record<string, string> {
  try {
    return JSON.parse(response);
  } catch (e) {
    return { "error.js": "// Failed to parse AI response" };
  }
}
