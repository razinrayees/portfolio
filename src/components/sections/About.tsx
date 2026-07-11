import React from 'react';
import { useSite } from '../../lib/SiteContext';

export function About() {
  const { data } = useSite();
  if (!data) return null;
  const { title, paragraphs } = data.about;

  return (
    <section id="about" className="py-16 md:py-32 px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-['Be_Vietnam'] font-semibold text-[32px] md:text-[40px] leading-[79%] mb-8 md:mb-16">
          {title}
        </h2>
        <div className="space-y-6 md:space-y-8 font-['Be_Vietnam'] font-normal text-[24px] md:text-[40px] leading-[120%] md:leading-[108%] max-w-4xl">
          {paragraphs.map((p, i) => {
            const parts = p.text.split(/(\{[0-9]+\})/);
            return (
              <p key={i}>
                {parts.map((part, j) => {
                  const match = part.match(/^\{([0-9]+)\}$/);
                  if (match) {
                    const idx = parseInt(match[1], 10);
                    return (
                      <span key={j} className="font-bold tracking-[-0.06em]">
                        {p.highlights[idx] ?? ''}
                      </span>
                    );
                  }
                  return part;
                })}
              </p>
            );
          })}
        </div>
      </div>
    </section>
  );
}
