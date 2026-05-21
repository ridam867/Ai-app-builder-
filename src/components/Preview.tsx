import React from 'react';
import {
  SandpackProvider,
  SandpackLayout,
  SandpackCodeEditor,
  SandpackPreview,
  SandpackFileExplorer
} from "@codesandbox/sandpack-react";

interface PreviewProps {
  files: Record<string, any>;
  activeFile: string;
}

export default function Preview({ files, activeFile }: PreviewProps) {
  return (
    <div className="flex-1 h-full overflow-hidden bg-[#0a0a0a]">
      <SandpackProvider
        template="react"
        theme="dark"
        files={files}
        options={{
          visibleFiles: [activeFile],
          activeFile: activeFile,
        }}
      >
        <SandpackLayout className="h-full border-none">
          <div className="flex-1 flex flex-col min-w-0 h-full border-r border-gray-800">
            <div className="h-10 bg-[#0d0d0d] flex items-center px-4 border-b border-gray-800 text-xs text-gray-400 font-mono">
              {activeFile}
            </div>
            <SandpackCodeEditor
              showTabs={false}
              showLineNumbers={true}
              style={{ height: 'calc(100% - 40px)' }}
            />
          </div>
          <div className="flex-1 min-w-0 h-full bg-white">
             <SandpackPreview
               style={{ height: '100%' }}
               showOpenInCodeSandbox={false}
               showRefreshButton={true}
             />
          </div>
        </SandpackLayout>
      </SandpackProvider>
    </div>
  );
}
