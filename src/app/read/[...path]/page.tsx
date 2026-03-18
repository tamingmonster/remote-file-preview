'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronRight, ArrowLeft, Download } from 'lucide-react';
import { MarkdownViewer } from '@/components/MarkdownViewer';
import { Logo } from '@/components/Logo';

interface PageProps {
  params: {
    path: string[];
  };
}

export default function ReadPage({ params }: PageProps) {
  const path = params.path.join('/');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchContent() {
      try {
        setLoading(true);
        const res = await fetch(`/api/file?path=${encodeURIComponent(path)}`);
        if (!res.ok) throw new Error('Failed to fetch file content');
        const data = await res.json();
        setContent(data.content);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    }

    fetchContent();
  }, [path]);

  const breadcrumbs = path.split('/');
  const parentPath = breadcrumbs.slice(0, -1).join('/');

  return (
    <main className="min-h-screen bg-[#FFF9F5] font-sans selection:bg-orange-200">
      <div className="bg-white/80 backdrop-blur-md border-b border-orange-100 sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link 
              href={parentPath ? `/browse/${parentPath}` : '/'}
              className="p-2 hover:bg-orange-50 rounded-xl transition-colors text-orange-400 hover:text-orange-600"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            
            <nav className="flex items-center text-sm text-gray-500 overflow-x-auto whitespace-nowrap">
              <Link 
                href="/" 
                className="hover:opacity-80 transition-opacity flex items-center gap-2 mr-2"
              >
                <Logo size="sm" showText={false} />
                <span className="font-bold text-gray-800 hover:text-orange-500 transition-colors">Home</span>
              </Link>
              {breadcrumbs.map((part, index) => {
                const isLast = index === breadcrumbs.length - 1;
                const partPath = breadcrumbs.slice(0, index + 1).join('/');
                return (
                  <div key={partPath} className="flex items-center">
                    <ChevronRight className="w-4 h-4 mx-1 text-orange-300" />
                    {isLast ? (
                      <span className="font-bold text-gray-800 bg-orange-100 px-3 py-1 rounded-full border border-orange-200">{decodeURIComponent(part)}</span>
                    ) : (
                      <Link 
                        href={`/browse/${partPath}`}
                        className="hover:text-orange-500 transition-colors font-medium"
                      >
                        {decodeURIComponent(part)}
                      </Link>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>
          
          <div className="flex items-center">
            <button
              onClick={() => {
                window.open(`/api/download?path=${encodeURIComponent(path)}`, '_blank');
              }}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-400 to-pink-400 text-white rounded-xl hover:opacity-90 transition-opacity text-sm font-medium shadow-sm hover:shadow-md"
              title="Download file"
            >
              <Download className="w-4 h-4" />
              Download
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6 md:p-12">
        {loading ? (
          <div className="flex flex-col gap-4 animate-pulse">
            <div className="h-8 bg-orange-100 rounded-xl w-3/4"></div>
            <div className="h-4 bg-orange-50 rounded-lg w-full"></div>
            <div className="h-4 bg-orange-50 rounded-lg w-full"></div>
            <div className="h-4 bg-orange-50 rounded-lg w-2/3"></div>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-2xl flex items-center gap-3">
            <span>😿</span> {error}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-orange-100 shadow-sm p-8 md:p-12">
            <MarkdownViewer content={content} />
          </div>
        )}
      </div>
    </main>
  );
}
