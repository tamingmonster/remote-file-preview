'use client';

/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { cn } from '@/lib/utils';

interface MarkdownViewerProps {
  content: string;
}

export function MarkdownViewer({ content }: MarkdownViewerProps) {
  return (
    <article className="prose prose-slate max-w-none lg:prose-lg dark:prose-invert">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ node, inline, className, children, ...props }: any) {
            const match = /language-(\w+)/.exec(className || '');
            return !inline && match ? (
              <SyntaxHighlighter
                {...props}
                style={oneDark}
                language={match[1]}
                PreTag="div"
                className="rounded-lg !bg-gray-800 !p-4 my-4"
              >
                {String(children).replace(/\n$/, '')}
              </SyntaxHighlighter>
            ) : (
              <code className={cn("bg-gray-100 text-gray-800 px-1.5 py-0.5 rounded text-sm font-medium", className)} {...props}>
                {children}
              </code>
            );
          },
          // Customize other elements if needed
          h1: ({ className, ...props }: any) => (
            <h1 className={cn("text-3xl font-bold tracking-tight mt-8 mb-4", className)} {...props} />
          ),
          h2: ({ className, ...props }: any) => (
            <h2 className={cn("text-2xl font-semibold tracking-tight mt-8 mb-4", className)} {...props} />
          ),
          p: ({ className, ...props }: any) => (
            <p className={cn("leading-7 [&:not(:first-child)]:mt-6", className)} {...props} />
          ),
          ul: ({ className, ...props }: any) => (
            <ul className={cn("my-6 ml-6 list-disc [&>li]:mt-2", className)} {...props} />
          ),
          a: ({ className, ...props }: any) => (
            <a className={cn("font-medium text-blue-600 underline underline-offset-4 hover:text-blue-800", className)} {...props} />
          ),
          blockquote: ({ className, ...props }: any) => (
            <blockquote className={cn("mt-6 border-l-4 border-gray-300 pl-6 italic text-gray-700", className)} {...props} />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}
