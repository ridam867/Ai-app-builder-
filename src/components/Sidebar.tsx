import React from 'react';
import { PanelLeft, Folder, File, ChevronRight, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileTreeItem {
  name: string;
  kind: 'file' | 'directory';
  children?: FileTreeItem[];
}

interface SidebarProps {
  files: Record<string, any>;
  activeFile: string;
  onFileSelect: (path: string) => void;
}

export default function Sidebar({ files, activeFile, onFileSelect }: SidebarProps) {
  const fileList = Object.keys(files);

  return (
    <div className="w-64 border-r border-gray-800 bg-[#0d0d0d] flex flex-col h-full text-gray-400">
      <div className="p-4 border-b border-gray-800 flex items-center justify-between">
        <span className="text-sm font-semibold text-gray-200 uppercase tracking-wider">Project</span>
        <PanelLeft size={16} />
      </div>
      <div className="flex-1 overflow-y-auto py-2">
        {fileList.map((path) => (
          <button
            key={path}
            onClick={() => onFileSelect(path)}
            className={cn(
              "w-full text-left px-4 py-1.5 text-sm flex items-center gap-2 hover:bg-[#1a1a1a] transition-colors",
              activeFile === path && "bg-[#1a1a1a] text-blue-400 border-l-2 border-blue-400"
            )}
          >
            <File size={14} />
            <span className="truncate">{path}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
