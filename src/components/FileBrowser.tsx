'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Search, FileText, Download } from 'lucide-react';
import { FileInfo } from '@/lib/file-system';
import { FileIcon } from './FileIcon';
import { cn } from '@/lib/utils';

import { Logo } from './Logo';

interface FileBrowserProps {
  initialPath?: string;
}

export function FileBrowser({ initialPath = '' }: FileBrowserProps) {
  const [files, setFiles] = useState<FileInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function fetchFiles() {
      try {
        setLoading(true);
        const res = await fetch(`/api/files?path=${encodeURIComponent(initialPath)}`);
        if (!res.ok) throw new Error('Failed to fetch files');
        const data = await res.json();
        setFiles(data.files);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    }

    fetchFiles();
  }, [initialPath]);

  const filteredFiles = files.filter(file => 
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const breadcrumbs = initialPath ? initialPath.split('/').filter(Boolean) : [];

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      {/* Header with Breadcrumbs and Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <nav className="flex items-center text-sm text-gray-500 overflow-x-auto whitespace-nowrap pb-2 md:pb-0">
          <Link 
            href="/" 
            className="hover:opacity-80 transition-opacity flex items-center gap-2 mr-2"
          >
            <Logo size="sm" showText={false} />
            <span className="font-bold text-gray-800 hover:text-orange-500 transition-colors">Home</span>
          </Link>
          {breadcrumbs.map((part, index) => {
            const path = breadcrumbs.slice(0, index + 1).join('/');
            return (
              <div key={path} className="flex items-center">
                <ChevronRight className="w-4 h-4 mx-1 text-orange-300" />
                <Link 
                  href={`/browse/${path}`}
                  className={cn(
                    "hover:text-orange-500 transition-colors",
                    index === breadcrumbs.length - 1 && "font-bold text-gray-800 bg-orange-100 px-3 py-1 rounded-full border border-orange-200"
                  )}
                >
                  {decodeURIComponent(part)}
                </Link>
              </div>
            );
          })}
        </nav>

        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-orange-300 group-focus-within:text-orange-500 transition-colors" />
          <input
            type="text"
            placeholder="Search files..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2.5 bg-white border-2 border-orange-100 rounded-2xl text-sm focus:outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100/50 w-full md:w-64 transition-all shadow-sm placeholder:text-orange-200/80 font-medium text-gray-700"
          />
        </div>
      </div>

      {/* File List */}
      <div className="bg-white rounded-3xl border border-orange-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-orange-400 animate-pulse flex flex-col items-center gap-3">
            <div className="w-12 h-12 bg-orange-100 rounded-full animate-bounce"></div>
            Loading your files...
          </div>
        ) : error ? (
          <div className="p-8 text-center text-red-500 bg-red-50 m-4 rounded-2xl border border-red-100">
            🙀 Oops! {error}
          </div>
        ) : filteredFiles.length === 0 ? (
          <div className="p-16 text-center text-gray-400 flex flex-col items-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-orange-50 mb-4 rotate-3">
              <FileText className="w-8 h-8 text-orange-300" />
            </div>
            <p className="text-lg font-medium text-gray-600">No files found here</p>
            <p className="text-sm mt-1">Try looking somewhere else! 🐾</p>
          </div>
        ) : (
          <div className="divide-y divide-orange-50">
            {filteredFiles.map((file) => (
              <Link
                key={file.name}
                href={
                  file.type === 'directory'
                    ? `/browse/${file.path}`
                    : `/read/${file.path}`
                }
                className="group flex items-center justify-between p-4 hover:bg-orange-50/50 transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-105",
                    file.type === 'directory' 
                      ? "bg-gradient-to-br from-orange-100 to-pink-100 text-orange-500 group-hover:shadow-md group-hover:shadow-orange-100" 
                      : "bg-gray-50 text-gray-400 group-hover:bg-white group-hover:shadow-sm group-hover:text-orange-400"
                  )}>
                    <FileIcon name={file.name} type={file.type} className="w-6 h-6" />
                  </div>
                  <div className="truncate">
                    <p className="font-medium text-gray-700 group-hover:text-orange-600 transition-colors truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-gray-400 mt-1 flex items-center gap-2">
                      <span className={cn("px-1.5 py-0.5 rounded-md", file.type === 'directory' ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-500')}>
                        {file.type === 'directory' ? '📁 Folder' : '📄 File'}
                      </span>
                      {file.type === 'file' && <span>• {formatSize(file.size)}</span>}
                      <span>• {formatDate(file.modifiedAt)}</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {file.type === 'file' && (
                    <div
                      onClick={(e) => {
                        e.preventDefault();
                        window.open(`/api/download?path=${encodeURIComponent(file.path)}`, '_blank');
                      }}
                      className="p-2 text-gray-300 hover:text-pink-500 hover:bg-pink-50 rounded-xl transition-all cursor-pointer hover:scale-110"
                      title="Download file"
                    >
                      <Download className="w-5 h-5" />
                    </div>
                  )}
                  <div className="w-8 h-8 rounded-full flex items-center justify-center group-hover:bg-orange-100 transition-colors">
                    <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-orange-500 transition-colors" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function formatSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}
