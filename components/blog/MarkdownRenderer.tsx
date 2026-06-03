import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSanitize from "rehype-sanitize";
import { Sandpack } from "@codesandbox/sandpack-react";

interface MarkdownRendererProps {
  content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <div className="prose prose-lg dark:prose-invert max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[
          rehypeSlug,
          [rehypeAutolinkHeadings, { behavior: "wrap" }],
          // Temporarily removing rehypeSanitize or configuring it to allow style/className if needed, 
          // but usually the custom components handle the raw AST node. 
          // However, rehypeSanitize might strip the 'className' from 'code' tags which tells us the language.
        ]}
        components={{
          h1: ({ ...props }) => <h1 className="text-4xl font-extrabold mt-8 mb-4" {...props} />,
          h2: ({ ...props }) => <h2 className="text-3xl font-bold mt-8 mb-4 border-b pb-2" {...props} />,
          h3: ({ ...props }) => <h3 className="text-2xl font-bold mt-6 mb-3" {...props} />,
          p: ({ ...props }) => <p className="leading-relaxed mb-4 text-muted-foreground" {...props} />,
          ul: ({ ...props }) => <ul className="list-disc list-inside mb-4 space-y-2" {...props} />,
          ol: ({ ...props }) => <ol className="list-decimal list-inside mb-4 space-y-2" {...props} />,
          li: ({ ...props }) => <li className="ml-4" {...props} />,
          blockquote: ({ ...props }) => (
            <blockquote className="border-l-4 pl-4 italic bg-muted py-2 my-4" {...props} />
          ),
          code({ node, inline, className, children, ...props }: any) {
            const match = /language-(\w+)/.exec(className || '');
            const meta = node?.data?.meta || '';
            const isLive = meta.includes('live') || className?.includes('live');
            
            // Check if it's a Sandpack live block
            // MDXEditor's sandpack plugin writes it as: ```tsx live react (or vanilla)
            if (!inline && match && isLive) {
              const template = meta.includes('react') ? 'react' : 'vanilla';
              return (
                <div className="my-8 not-prose">
                  <Sandpack
                    template={template as any}
                    theme="light"
                    files={{
                      [template === 'react' ? '/App.js' : '/index.js']: String(children).replace(/\n$/, ''),
                    }}
                    options={{
                      showLineNumbers: true,
                      showInlineErrors: true,
                      editorHeight: 400,
                    }}
                  />
                </div>
              );
            }

            return !inline ? (
              <pre className="bg-muted p-4 rounded-lg overflow-x-auto my-6 font-mono text-sm">
                <code className={className} {...props}>
                  {children}
                </code>
              </pre>
            ) : (
              <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono" {...props}>
                {children}
              </code>
            );
          },
          pre: ({ children }) => <>{children}</>,
          a: ({ ...props }) => (
            <a className="text-primary hover:underline font-medium" {...props} />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
