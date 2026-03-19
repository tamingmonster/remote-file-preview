'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Download, FileText } from 'lucide-react';
import { MarkdownViewer } from '@/components/MarkdownViewer';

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
  const fileName = breadcrumbs[breadcrumbs.length - 1];

  return (
    <main className="min-h-screen font-sans selection:bg-vintage-accent selection:text-white pb-24">
      {/* Elegant minimalist header */}
      <header className="max-w-3xl mx-auto px-6 py-12 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-vintage-300/50">
        <div className="flex items-center gap-4">
          <Link 
            href={parentPath ? `/browse/${parentPath}` : '/'}
            className="w-10 h-10 rounded-full border border-vintage-400 flex items-center justify-center text-vintage-800 hover:bg-vintage-900 hover:text-vintage-50 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          </Link>
          <div>
            <h1 className="font-serif text-2xl text-vintage-900 tracking-tight">{decodeURIComponent(fileName)}</h1>
            <p className="text-xs font-sans uppercase tracking-widest text-vintage-700 mt-1">Document Reader</p>
          </div>
        </div>
        
        <button
          onClick={() => {
            window.open(`/api/download?path=${encodeURIComponent(path)}`, '_blank');
          }}
          className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-full border border-vintage-900 text-xs font-sans uppercase tracking-widest text-vintage-900 hover:bg-vintage-900 hover:text-vintage-50 transition-colors w-full md:w-auto"
          title="Download file"
        >
          <Download className="w-3 h-3" />
          Download
        </button>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 mt-12 relative z-10">
        {loading ? (
          <div className="flex flex-col gap-6 animate-pulse opacity-60">
            <div className="h-10 bg-vintage-300/30 rounded w-3/4"></div>
            <div className="space-y-3 mt-8">
              <div className="h-4 bg-vintage-200/50 rounded w-full"></div>
              <div className="h-4 bg-vintage-200/50 rounded w-full"></div>
              <div className="h-4 bg-vintage-200/50 rounded w-5/6"></div>
            </div>
            <div className="space-y-3 mt-8">
              <div className="h-4 bg-vintage-200/50 rounded w-full"></div>
              <div className="h-4 bg-vintage-200/50 rounded w-4/5"></div>
            </div>
          </div>
        ) : error ? (
          <div className="bg-red-50/50 border border-red-200/50 text-red-800 px-6 py-8 rounded-xl flex flex-col items-center justify-center text-center gap-4">
            <FileText className="w-8 h-8 opacity-50" />
            <div>
              <p className="font-serif text-lg">Unable to read file</p>
              <p className="text-sm font-sans mt-1 opacity-80">{error}</p>
            </div>
          </div>
        ) : (
          <div className="relative py-8">
            <div className="relative z-10">
              <MarkdownViewer content={content} />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
