import React from 'react';
import { useSite } from '../../lib/SiteContext';

export function Quote() {
  const { data } = useSite();
  if (!data) return null;
  const { text, highlights, ctaText, ctaLink } = data.quote;

  const parts = text.split(/(\{[0-9]+\})/);

  return (
    <section className="py-12 md:py-20 px-6 md:px-8 bg-gradient-to-r from-blue-400 to-cyan-400">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center">
        <p className="text-white text-[28px] md:text-[40px] leading-[110%] md:leading-[79%] max-w-3xl mb-8 md:mb-0">
          {parts.map((part, j) => {
            const match = part.match(/^\{([0-9]+)\}$/);
            if (match) {
              const idx = parseInt(match[1], 10);
              return (
                <span key={j} className="font-['Be_Vietnam'] font-bold">
                  {highlights[idx] ?? ''}
                </span>
              );
            }
            return part;
          })}
        </p>
        <a
          href={ctaLink}
          target="_blank"
          rel="noopener noreferrer"
          className="font-['Be_Vietnam'] font-semibold text-[20px] md:text-[25px] leading-[100%] tracking-[-0.09em] px-8 md:px-12 py-3 md:py-4 bg-white text-black hover:bg-opacity-90 transition-colors"
        >
          {ctaText}
        </a>
      </div>
    </section>
  );
}
