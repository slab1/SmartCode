import React, { useState } from 'react';
import { ChevronRight, User, Bell, Shield, Palette, Info, LogOut, Save, Moon, Sun } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

interface SettingItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  type: 'toggle' | 'select' | 'button' | 'info';
  value?: any;
  options?: { label: string; value: string }[];
  action?: () => void;
}

const Settings: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  const [settings, setSettings] = useState({
    theme: 'light',
    fontSize: 'medium',
    autoSave: true,
    notifications: true,
    aiProvider: 'openai',
    codeCompletion: true,
    linting: true
  });

  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSaveSettings = () => {
    localStorage.setItem('smartcode_settings', JSON.stringify(settings));
    alert('Settings saved successfully!');
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const settingSections = [
    {
      title: 'Account',
      items: [
        {
          id: 'profile',
          label: 'Profile',
          icon: <User size={20} />,
          type: 'info',
          value: user?.email
        }
      ]
    },
    {
      title: 'Appearance',
      items: [
        {
          id: 'theme',
          label: 'Theme',
          icon: isDarkMode ? <Moon size={20} /> : <Sun size={20} />,
          type: 'select',
          value: settings.theme,
          options: [
            { label: 'Light', value: 'light' },
            { label: 'Dark', value: 'dark' },
            { label: 'Auto', value: 'auto' }
          ]
        },
        {
          id: 'fontSize',
          label: 'Font Size',
          icon: <Palette size={20} />,
          type: 'select',
          value: settings.fontSize,
          options: [
            { label: 'Small', value: 'small' },
            { label: 'Medium', value: 'medium' },
            { label: 'Large', value: 'large' }
          ]
        }
      ]
    },
    {
      title: 'Editor',
      items: [
        {
          id: 'autoSave',
          label: 'Auto Save',
          icon: <Save size={20} />,
          type: 'toggle',
          value: settings.autoSave
        },
        {
          id: 'codeCompletion',
          label: 'Code Completion',
          icon: <Shield size={20} />,
          type: 'toggle',
          value: settings.codeCompletion
        },
        {
          id: 'linting',
          label: 'Real-time Linting',
          icon: <Shield size={20} />,
          type: 'toggle',
          value: settings.linting
        }
      ]
    },
    {
      title: 'AI Assistant',
      items: [
        {
          id: 'aiProvider',
          label: 'AI Provider',
          icon: <Info size={20} />,
          type: 'select',
          value: settings.aiProvider,
          options: [
            { label: 'OpenAI GPT-4', value: 'openai' },
            { label: 'Anthropic Claude', value: 'anthropic' }
          ]
        }
      ]
    },
    {
      title: 'Notifications',
      items: [
        {
          id: 'notifications',
          label: 'Push Notifications',
          icon: <Bell size={20} />,
          type: 'toggle',
          value: settings.notifications
        }
      ]
    }
  ];

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b p-4">
        <h1 className="text-xl font-bold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-600 mt-1">Manage your preferences</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {settingSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-6">
            <div className="px-4 py-2">
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                {section.title}
              </h2>
            </div>
            <div className="bg-white border-y">
              {section.items.map((item: any, itemIndex) => (
                <div
                  key={item.id}
                  className={`flex items-center justify-between p-4 ${
                    itemIndex < section.items.length - 1 ? 'border-b' : ''
                  }`}
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div className="text-gray-600">{item.icon}</div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{item.label}</p>
                      {item.type === 'info' && item.value && (
                        <p className="text-xs text-gray-500 mt-1">{item.value}</p>
                      )}
                    </div>
                  </div>
                  <div>
                    {item.type === 'toggle' && (
                      <button
                        onClick={() => handleSettingChange(item.id, !item.value)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          item.value ? 'bg-blue-500' : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            item.value ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    )}
                    {item.type === 'select' && (
                      <select
                        value={item.value}
                        onChange={(e) => handleSettingChange(item.id, e.target.value)}
                        className="px-3 py-1 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        {item.options?.map((option: any) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    )}
                    {item.type === 'button' && (
                      <button
                        onClick={item.action}
                        className="text-blue-500 hover:text-blue-600"
                      >
                        <ChevronRight size={20} />
                      </button>
                    )}
                    {item.type === 'info' && !item.value && (
                      <ChevronRight size={20} className="text-gray-400" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* About Section */}
        <div className="mb-6">
          <div className="px-4 py-2">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
              About
            </h2>
          </div>
          <div className="bg-white border-y">
            <div className="p-4 border-b">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-900">Version</span>
                <span className="text-sm text-gray-600">1.0.0</span>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-900">Build</span>
                <span className="text-sm text-gray-600">2025.11.01</span>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="px-4 pb-6 space-y-3">
          <button
            onClick={handleSaveSettings}
            className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition"
          >
            Save Settings
          </button>
          <button
            onClick={handleLogout}
            className="w-full bg-red-500 text-white py-3 rounded-lg font-medium hover:bg-red-600 transition flex items-center justify-center gap-2"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
