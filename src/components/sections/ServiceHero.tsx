import React from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from '../ui/Button';
import { scrollToSection } from '../../lib/utils';
import { useSite } from '../../lib/SiteContext';

export function ServiceHero() {
  const { data } = useSite();
  const { title, subtitle, ctaText, accentText } = data.service.hero;

  const handleGetStartedClick = () => {
    scrollToSection('#contact');
  };

  const handleScrollDown = () => {
    scrollToSection('#about');
  };

  const titleLines = title.split(/\\n|\n/);
  const subtitleParts = subtitle.split(/(\{[0-9]+\})/);

  return (
    <div className="min-h-screen flex flex-col justify-center px-8 relative">
      <div className="max-w-7xl mx-auto w-full">
        <h1 className="font-['Be_Vietnam'] font-semibold text-[40px] md:text-[100px] leading-[1.1] md:leading-[79%] mb-4">
          {titleLines.map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i < titleLines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </h1>
        <p className="font-['Be_Vietnam'] font-semibold text-[24px] md:text-[40px] leading-[1.2] md:leading-[93%] max-w-4xl mb-12">
          {subtitleParts.map((part, j) => {
            if (part === '{0}') {
              return (
                <span key={j} className="text-cyan-500">
                  {accentText}
                </span>
              );
            }
            return part;
          })}
        </p>
        <div>
          <Button onClick={handleGetStartedClick}>{ctaText}</Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <button
          onClick={handleScrollDown}
          className="flex flex-col items-center text-black hover:text-gray-600 transition-colors animate-bounce"
          aria-label="Scroll down"
        >
          <ChevronDown size={32} />
        </button>
      </div>
    </div>
  );
}
