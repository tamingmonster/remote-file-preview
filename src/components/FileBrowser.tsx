'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Search, FileText, Download, ArrowLeft } from 'lucide-react';
import { FileInfo } from '@/lib/file-system';
import { FileIcon } from './FileIcon';
import { cn } from '@/lib/utils';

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
    <div className="max-w-4xl mx-auto p-4 md:p-8 space-y-8 pb-20">
      {/* Header section with vintage poster feel */}
      <header className="flex flex-col items-center justify-center pt-8 pb-4">
        <h1 className="text-4xl md:text-5xl font-serif text-vintage-900 tracking-tight mb-2">Directory</h1>
        <div className="flex items-center gap-2 text-xs font-sans tracking-widest text-vintage-700 uppercase">
          <span>Explore</span> • <span>{files.length} Items</span> • <span>System</span>
        </div>
      </header>

      {/* Navigation & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-vintage-300/50 pb-4">
        <nav className="flex items-center text-sm font-sans text-vintage-700 overflow-x-auto whitespace-nowrap scrollbar-hide">
          <Link 
            href="/" 
            className="flex items-center hover:text-vintage-accent transition-colors"
          >
            {breadcrumbs.length > 0 && <ArrowLeft className="w-4 h-4 mr-2" />}
            <span className="font-semibold uppercase tracking-wider text-xs">Home</span>
          </Link>
          {breadcrumbs.map((part, index) => {
            const path = breadcrumbs.slice(0, index + 1).join('/');
            const isLast = index === breadcrumbs.length - 1;
            return (
              <div key={path} className="flex items-center">
                <ChevronRight className="w-4 h-4 mx-2 opacity-50" />
                <Link 
                  href={`/browse/${path}`}
                  className={cn(
                    "hover:text-vintage-accent transition-colors uppercase tracking-wider text-xs",
                    isLast ? "font-bold text-vintage-900 border-b border-vintage-accent" : ""
                  )}
                >
                  {decodeURIComponent(part)}
                </Link>
              </div>
            );
          })}
        </nav>

        <div className="relative group w-full md:w-64">
          <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-vintage-700" />
          <input
            type="text"
            placeholder="Search files..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent border-b border-vintage-400 py-2 pl-7 pr-4 text-sm focus:outline-none focus:border-vintage-900 transition-colors placeholder:text-vintage-700/60 text-vintage-900 font-sans"
          />
        </div>
      </div>

      {/* File List */}
      <div className="bg-vintage-50 rounded-2xl border border-vintage-200/60 overflow-hidden relative">
        
        {loading ? (
          <div className="p-16 text-center flex flex-col items-center gap-4">
            <div className="w-8 h-8 border-2 border-vintage-accent border-t-transparent rounded-full animate-spin"></div>
            <p className="font-serif text-vintage-700 italic">Retrieving archives...</p>
          </div>
        ) : error ? (
          <div className="p-12 text-center text-red-800 bg-red-50/50 m-4 rounded-xl border border-red-200">
            <p className="font-serif text-lg">Error accessing directory</p>
            <p className="text-sm mt-2 font-sans opacity-80">{error}</p>
          </div>
        ) : filteredFiles.length === 0 ? (
          <div className="p-20 text-center text-vintage-700 flex flex-col items-center">
            <FileText className="w-12 h-12 mb-4 opacity-40 stroke-[1.5]" />
            <p className="text-xl font-serif text-vintage-900">No records found</p>
            <p className="text-sm mt-2 font-sans uppercase tracking-widest text-xs">The archive is empty</p>
          </div>
        ) : (
          <div className="divide-y divide-vintage-200/50">
            {filteredFiles.map((file) => (
              <Link
                key={file.name}
                href={
                  file.type === 'directory'
                    ? `/browse/${file.path}`
                    : `/read/${file.path}`
                }
                className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 md:p-5 hover:bg-vintage-100/50 transition-colors relative z-10"
              >
                <div className="flex items-center gap-4 min-w-0 mb-3 sm:mb-0">
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center shrink-0 border transition-colors",
                    file.type === 'directory' 
                      ? "bg-vintage-200/50 border-vintage-300 text-vintage-900 group-hover:bg-vintage-accent group-hover:text-white group-hover:border-vintage-accent" 
                      : "bg-transparent border-vintage-300 text-vintage-700 group-hover:border-vintage-900 group-hover:text-vintage-900"
                  )}>
                    <FileIcon name={file.name} type={file.type} className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <p className="font-serif text-lg text-vintage-900 group-hover:text-vintage-accent transition-colors truncate">
                      {file.name}
                    </p>
                    <p className="text-xs font-sans text-vintage-700 mt-1 flex items-center gap-2">
                      <span className="uppercase tracking-wider">
                        {file.type === 'directory' ? 'Folder' : 'File'}
                      </span>
                      {file.type === 'file' && <span className="opacity-50">•</span>}
                      {file.type === 'file' && <span>{formatSize(file.size)}</span>}
                      <span className="opacity-50">•</span>
                      <span>{formatDate(file.modifiedAt)}</span>
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 pl-14 sm:pl-0">
                  {file.type === 'file' && (
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        window.open(`/api/download?path=${encodeURIComponent(file.path)}`, '_blank');
                      }}
                      className="px-4 py-1.5 rounded-full border border-vintage-400 text-xs font-sans uppercase tracking-widest text-vintage-900 hover:bg-vintage-900 hover:text-vintage-50 transition-all flex items-center gap-2"
                      title="Download file"
                    >
                      <Download className="w-3 h-3" />
                      <span>Get</span>
                    </button>
                  )}
                  <div className="hidden sm:flex w-8 h-8 rounded-full items-center justify-center">
                    <ChevronRight className="w-5 h-5 text-vintage-400 group-hover:text-vintage-accent transition-colors group-hover:translate-x-1" />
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
    day: 'numeric'
  });
}
