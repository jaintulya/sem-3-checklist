import { Check, Copy } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ZoomableImage } from './ZoomableImage';

function CodeBlock({ children, className }: { children?: ReactNode; className?: string }) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const code = String(children ?? '').replace(/\n$/, '');
  const isInline = !className && !code.includes('\n');

  if (isInline) {
    return <code className={className}>{children}</code>;
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopyStatus('copied');
      setTimeout(() => setCopyStatus('idle'), 1500);
    } catch {
      setCopyStatus('failed');
      setTimeout(() => setCopyStatus('idle'), 2000);
    }
  };

  return (
    <div className="relative group my-3">
      <button
        type="button"
        onClick={handleCopy}
        className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium bg-zinc-800/90 text-zinc-200 hover:bg-zinc-700 border border-zinc-700 opacity-85 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-opacity"
        title="Copy snippet"
      >
        {copyStatus === 'copied' ? (
          <Check className="w-3 h-3 text-emerald-400" />
        ) : (
          <Copy className="w-3 h-3" />
        )}
        {copyStatus === 'copied' ? 'Copied' : copyStatus === 'failed' ? 'Failed' : 'Copy'}
      </button>
      <pre className="overflow-x-auto rounded-xl bg-[var(--code-bg)] p-3.5 pr-16 sm:pr-3.5 text-[12.5px] sm:text-[13px] leading-relaxed text-[var(--code-fg)] border border-[var(--code-border)]">
        <code className={className}>{code}</code>
      </pre>
    </div>
  );
}

export function MarkdownContent({ content }: { content: string }) {
  return (
    <div className="exam-markdown">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          pre: ({ children }) => <>{children}</>,
          code: ({ className, children }) => (
            <CodeBlock className={className}>{children}</CodeBlock>
          ),
          table: ({ children }) => (
            <div className="exam-table-wrap">
              <table>{children}</table>
            </div>
          ),
          img: ({ src, alt }) => (
            <ZoomableImage
              src={src}
              alt={alt || 'Exam Diagram'}
              className="max-w-full h-auto rounded-xl border border-[var(--border)] bg-white p-2"
              wrapperClassName="my-3"
            />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
