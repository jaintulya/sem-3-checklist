import { Check, Copy } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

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
        className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium bg-zinc-800/90 text-zinc-200 hover:bg-zinc-700 border border-zinc-700 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
        title="Copy"
      >
        {copyStatus === 'copied' ? (
          <Check className="w-3 h-3 text-emerald-400" />
        ) : (
          <Copy className="w-3 h-3" />
        )}
        {copyStatus === 'copied' ? 'Copied' : copyStatus === 'failed' ? 'Failed' : 'Copy'}
      </button>
      <pre className="overflow-x-auto rounded-lg bg-[#141417] p-3.5 text-[13px] leading-relaxed text-zinc-100 border border-zinc-800">
        <code className={className}>{code}</code>
      </pre>
    </div>
  );
}

export function MarkdownContent({ content }: { content: string }) {
  return (
    <div className="exam-markdown text-[14.5px] sm:text-[15px] text-stone-700 dark:text-zinc-300">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          pre: ({ children }) => <>{children}</>,
          code: ({ className, children }) => (
            <CodeBlock className={className}>{children}</CodeBlock>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
