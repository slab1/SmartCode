import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronDown, File, Folder, Plus, Trash2, Edit2, Search } from 'lucide-react';
import api from '../services/api';

interface FileNode {
  id: string;
  name: string;
  path: string;
  type: 'file' | 'directory';
  size?: number;
  modified?: string;
  children?: FileNode[];
  expanded?: boolean;
}

interface FileBrowserProps {
  projectId: string;
  onFileSelect: (file: FileNode) => void;
}

const FileBrowser: React.FC<FileBrowserProps> = ({ projectId, onFileSelect }) => {
  const [files, setFiles] = useState<FileNode[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [showNewFileModal, setShowNewFileModal] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [currentPath, setCurrentPath] = useState('');

  useEffect(() => {
    loadFiles();
  }, [projectId]);

  const loadFiles = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/projects/${projectId}/files`);
      setFiles(buildFileTree(response.data.files));
    } catch (error) {
      console.error('Failed to load files:', error);
    } finally {
      setLoading(false);
    }
  };

  const buildFileTree = (flatFiles: any[]): FileNode[] => {
    const root: FileNode[] = [];
    const map = new Map<string, FileNode>();

    flatFiles.forEach(file => {
      const node: FileNode = {
        id: file.id,
        name: file.name || file.path.split('/').pop() || '',
        path: file.path,
        type: file.type || 'file',
        size: file.size,
        modified: file.updatedAt,
        children: [],
        expanded: false
      };
      map.set(file.path, node);
    });

    flatFiles.forEach(file => {
      const node = map.get(file.path);
      if (!node) return;

      const parentPath = file.path.substring(0, file.path.lastIndexOf('/'));
      const parent = map.get(parentPath);

      if (parent && parent.children) {
        parent.children.push(node);
      } else {
        root.push(node);
      }
    });

    return root;
  };

  const toggleExpand = (node: FileNode) => {
    const updateNode = (nodes: FileNode[]): FileNode[] => {
      return nodes.map(n => {
        if (n.id === node.id) {
          return { ...n, expanded: !n.expanded };
        }
        if (n.children) {
          return { ...n, children: updateNode(n.children) };
        }
        return n;
      });
    };
    setFiles(updateNode(files));
  };

  const handleFileClick = (node: FileNode) => {
    if (node.type === 'directory') {
      toggleExpand(node);
    } else {
      setSelectedFile(node.id);
      onFileSelect(node);
    }
  };

  const createNewFile = async () => {
    if (!newFileName.trim()) return;

    try {
      await api.post(`/projects/${projectId}/files`, {
        path: currentPath ? `${currentPath}/${newFileName}` : newFileName,
        content: '',
        type: newFileName.includes('.') ? 'file' : 'directory'
      });
      setShowNewFileModal(false);
      setNewFileName('');
      loadFiles();
    } catch (error) {
      console.error('Failed to create file:', error);
    }
  };

  const deleteFile = async (fileId: string) => {
    if (!confirm('Are you sure you want to delete this file?')) return;

    try {
      await api.delete(`/projects/${projectId}/files/${fileId}`);
      loadFiles();
    } catch (error) {
      console.error('Failed to delete file:', error);
    }
  };

  const renderFileNode = (node: FileNode, level: number = 0) => {
    const isSelected = selectedFile === node.id;
    const Icon = node.type === 'directory' ? Folder : File;
    const ChevronIcon = node.expanded ? ChevronDown : ChevronRight;

    const filtered = searchQuery
      ? node.name.toLowerCase().includes(searchQuery.toLowerCase())
      : true;

    if (!filtered) return null;

    return (
      <div key={node.id}>
        <div
          className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors ${
            isSelected ? 'bg-blue-500 text-white' : 'hover:bg-gray-100'
          }`}
          style={{ paddingLeft: `${level * 16 + 8}px` }}
          onClick={() => handleFileClick(node)}
        >
          {node.type === 'directory' && node.children && node.children.length > 0 && (
            <ChevronIcon size={16} />
          )}
          <Icon size={18} className={node.type === 'directory' ? 'text-blue-500' : 'text-gray-600'} />
          <span className="flex-1 text-sm truncate">{node.name}</span>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100">
            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteFile(node.id);
              }}
              className="p-1 hover:bg-red-100 rounded"
            >
              <Trash2 size={14} className="text-red-500" />
            </button>
          </div>
        </div>
        {node.type === 'directory' && node.expanded && node.children && (
          <div>
            {node.children.map(child => renderFileNode(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex items-center gap-2 mb-3">
          <h2 className="text-lg font-semibold">Files</h2>
          <button
            onClick={() => setShowNewFileModal(true)}
            className="ml-auto p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            <Plus size={18} />
          </button>
        </div>
        
        {/* Search */}
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search files..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* File Tree */}
      <div className="flex-1 overflow-y-auto p-2">
        {files.length === 0 ? (
          <div className="text-center text-gray-500 mt-8">
            <Folder size={48} className="mx-auto mb-2 opacity-50" />
            <p>No files yet</p>
            <button
              onClick={() => setShowNewFileModal(true)}
              className="mt-4 text-blue-500 hover:underline"
            >
              Create your first file
            </button>
          </div>
        ) : (
          files.map(node => renderFileNode(node))
        )}
      </div>

      {/* New File Modal */}
      {showNewFileModal && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm">
            <h3 className="text-lg font-semibold mb-4">Create New File</h3>
            <input
              type="text"
              placeholder="File name..."
              value={newFileName}
              onChange={(e) => setNewFileName(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
              autoFocus
            />
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setShowNewFileModal(false);
                  setNewFileName('');
                }}
                className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={createNewFile}
                className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileBrowser;
