import React from 'react';
import katex from 'katex';

interface RichTextProps {
  text: string;
}

/**
 * Renders inline text that may contain $...$ LaTeX segments using KaTeX.
 */
export const RichText: React.FC<RichTextProps> = ({ text }) => {
  const parts = text.split(/(\$[^$]+\$)/g);

  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          const expr = part.slice(1, -1);
          try {
            const html = katex.renderToString(expr, {
              displayMode: false,
              throwOnError: false,
              strict: false,
            });
            return (
              <span
                key={idx}
                style={{ display: 'inline-block', margin: '0 2px' }}
                dangerouslySetInnerHTML={{ __html: html }}
              />
            );
          } catch {
            return <span key={idx}>{expr}</span>;
          }
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
};
