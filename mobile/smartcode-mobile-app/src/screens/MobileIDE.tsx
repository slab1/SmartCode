import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Code2, FolderTree, MessageSquare, Settings as SettingsIcon, Menu, X } from 'lucide-react';
import CodeEditor from './CodeEditor';
import FileBrowser from './FileBrowser';
import AIChat from './AIChat';
import Settings from './Settings';

type TabType = 'editor' | 'files' | 'ai' | 'settings';

const MobileIDE: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const [activeTab, setActiveTab] = useState<TabType>('editor');
  const [selectedFile, setSelectedFile] = useState<any>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleFileSelect = (file: any) => {
    setSelectedFile(file);
    setActiveTab('editor');
  };

  const tabs = [
    { id: 'editor' as TabType, label: 'Editor', icon: Code2 },
    { id: 'files' as TabType, label: 'Files', icon: FolderTree },
    { id: 'ai' as TabType, label: 'AI', icon: MessageSquare },
    { id: 'settings' as TabType, label: 'Settings', icon: SettingsIcon }
  ];

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Top Bar */}
      <div className="bg-indigo-600 text-white px-4 py-3 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <Code2 size={24} />
          <div>
            <h1 className="text-base font-bold">SmartCode Studio</h1>
            {selectedFile && (
              <p className="text-xs opacity-90">{selectedFile.name}</p>
            )}
          </div>
        </div>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-2 hover:bg-indigo-700 rounded-lg transition"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        {activeTab === 'editor' && (
          <CodeEditor projectId={projectId || ''} selectedFile={selectedFile} />
        )}
        {activeTab === 'files' && (
          <FileBrowser projectId={projectId || ''} onFileSelect={handleFileSelect} />
        )}
        {activeTab === 'ai' && (
          <AIChat
            projectId={projectId || ''}
            context={{
              file: selectedFile?.path,
              selection: undefined
            }}
          />
        )}
        {activeTab === 'settings' && <Settings />}
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white border-t flex items-center justify-around py-2 shadow-lg">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center py-2 px-4 rounded-lg transition-colors ${
                isActive
                  ? 'text-indigo-600 bg-indigo-50'
                  : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
              }`}
            >
              <Icon size={22} className="mb-1" />
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Quick Menu Overlay */}
      {menuOpen && (
        <div
          className="absolute inset-0 bg-black bg-opacity-50 z-50"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="absolute top-14 right-4 bg-white rounded-lg shadow-xl p-2 min-w-[200px]"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="w-full text-left px-4 py-3 hover:bg-gray-100 rounded-lg transition">
              Save All
            </button>
            <button className="w-full text-left px-4 py-3 hover:bg-gray-100 rounded-lg transition">
              Project Settings
            </button>
            <button className="w-full text-left px-4 py-3 hover:bg-gray-100 rounded-lg transition">
              Export Project
            </button>
            <div className="border-t my-2"></div>
            <button className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition">
              Close Project
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileIDE;
