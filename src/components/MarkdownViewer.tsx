'use client';

/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */

import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { cn } from '@/lib/utils';

interface MarkdownViewerProps {
  content: string;
}

export function MarkdownViewer({ content }: MarkdownViewerProps) {
  return (
    <article className="prose prose-vintage max-w-none lg:prose-lg">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={{
          pre: ({ children, ...props }: any) => {
            return (
              <pre className="overflow-auto my-6 bg-[#1A1917] p-6 rounded-xl text-sm leading-relaxed" {...props}>
                {children}
              </pre>
            );
          },
          code({ node, inline, className, children, ...props }: any) {
            const match = /language-(\w+)/.exec(className || '');
            return !inline && match ? (
              <SyntaxHighlighter
                {...props}
                style={oneDark}
                language={match[1]}
                PreTag="div"
                className="!bg-transparent !p-0 !m-0"
              >
                {String(children).replace(/\n$/, '')}
              </SyntaxHighlighter>
            ) : !inline ? (
               <code className={cn("text-[#ABB2BF] font-mono", className)} {...props}>
                {children}
              </code>
            ) : (
              <code className={cn("bg-vintage-200/50 text-vintage-900 px-1.5 py-0.5 rounded text-sm font-mono border border-vintage-300/50", className)} {...props}>
                {children}
              </code>
            );
          },
          h1: ({ className, ...props }: any) => (
            <h1 className={cn("text-4xl md:text-5xl font-serif text-vintage-900 tracking-tight mt-12 mb-6 font-medium", className)} {...props} />
          ),
          h2: ({ className, ...props }: any) => (
            <h2 className={cn("text-2xl md:text-3xl font-serif text-vintage-800 tracking-tight mt-10 mb-5 font-medium border-b border-vintage-300/30 pb-2", className)} {...props} />
          ),
          h3: ({ className, ...props }: any) => (
            <h3 className={cn("text-xl md:text-2xl font-serif text-vintage-800 mt-8 mb-4", className)} {...props} />
          ),
          p: ({ className, ...props }: any) => (
            <p className={cn("leading-relaxed text-vintage-800/90 font-sans mb-6", className)} {...props} />
          ),
          ul: ({ className, ...props }: any) => (
            <ul className={cn("my-6 ml-6 list-disc space-y-2 text-vintage-800/90 marker:text-vintage-400", className)} {...props} />
          ),
          ol: ({ className, ...props }: any) => (
            <ol className={cn("my-6 ml-6 list-decimal space-y-2 text-vintage-800/90", className)} {...props} />
          ),
          a: ({ className, ...props }: any) => (
            <a className={cn("font-medium text-vintage-accent underline decoration-vintage-accent/30 underline-offset-4 hover:decoration-vintage-accent transition-all", className)} {...props} />
          ),
          blockquote: ({ className, ...props }: any) => (
            <blockquote className={cn("mt-8 mb-8 border-l-2 border-vintage-accent pl-6 italic text-vintage-700 font-serif text-lg bg-vintage-100/30 py-4 pr-4 rounded-r-lg", className)} {...props} />
          ),
          hr: ({ className, ...props }: any) => (
            <hr className={cn("my-10 border-vintage-300/50", className)} {...props} />
          ),
          table: ({ className, ...props }: any) => (
            <div className="overflow-x-auto my-8 rounded-lg border border-vintage-300/50">
              <table className={cn("w-full text-left text-sm text-vintage-800", className)} {...props} />
            </div>
          ),
          th: ({ className, ...props }: any) => (
            <th className={cn("bg-vintage-200/50 px-4 py-3 font-medium text-vintage-900 border-b border-vintage-300/50", className)} {...props} />
          ),
          td: ({ className, ...props }: any) => (
            <td className={cn("px-4 py-3 border-b border-vintage-200/50 last:border-0", className)} {...props} />
          ),
          details: ({ className, ...props }: any) => (
            <details className={cn("my-6 rounded-lg border border-vintage-300/50 bg-vintage-100/30 p-4 [&_summary::-webkit-details-marker]:hidden group", className)} {...props} />
          ),
          summary: ({ className, ...props }: any) => {
            // 从 children 中提取实际内容，避免重复渲染展开图标
            const childrenArray = React.Children.toArray(props.children);
            const content = childrenArray.filter(child => typeof child !== 'string' || child.trim() !== '▶');
            
            return (
              <summary className={cn("flex cursor-pointer items-center font-medium text-vintage-900 outline-none hover:text-vintage-accent transition-colors", className)} {...props}>
                <span className="mr-2 transition-transform duration-200 group-open:rotate-90 text-xs">▶</span>
                {content}
              </summary>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}
