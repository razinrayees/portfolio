import React, { useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { useSite } from '../../lib/SiteContext';

export function Certificates() {
  const { data } = useSite();
  if (!data) return null;
  const { providers } = data.certificates;
  const [active, setActive] = useState<number | null>(null);

  const selected = active !== null ? providers[active] : null;

  return (
    <section id="certificates" className="py-12 px-6 bg-white">
      <div className="max-w-7xl mx-auto">

        <p className="font-['Be_Vietnam'] text-xs font-semibold tracking-[0.2em] uppercase text-neutral-400 mb-8 text-center">
          Certified From
        </p>

        {/* Logo strip */}
        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16">
          {providers.map((p, i) => (
            <button
              key={i}
              onClick={() => setActive(active === i ? null : i)}
              className={`relative flex items-center justify-center h-8 transition-all duration-300 ${
                active === i ? 'opacity-100' : 'opacity-90 hover:opacity-100'
              }`}
            >
              <img
                src={p.logo}
                alt={p.provider}
                className="h-full w-auto object-contain"
              />
              {active === i && (
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-black" />
              )}
            </button>
          ))}
        </div>

        {/* Expanded cert detail */}
        {selected && (
          <div className="mt-8 border-t border-neutral-200 pt-8 animate-fade-in">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-black font-['Be_Vietnam'] font-semibold text-2xl">{selected.provider}</h3>
                <p className="text-neutral-400 text-sm mt-1">{selected.subtitle}</p>
              </div>
              <button onClick={() => setActive(null)} className="text-neutral-400 hover:text-black transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6">
              {selected.courses.map((course, ci) => (
                <div key={ci}>
                  {selected.courses.length > 1 && (
                    <p className="text-neutral-400 text-xs uppercase tracking-widest mb-3">{course.title}</p>
                  )}
                  <div className="flex flex-col gap-px">
                    {course.certificates.map((cert, ki) => (
                      <div key={ki} className="flex items-center justify-between py-4 border-b border-neutral-100 group">
                        <span className="text-neutral-600 text-sm group-hover:text-black transition-colors">{cert.title}</span>
                        {cert.link && (
                          <a
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-neutral-400 hover:text-black transition-colors text-xs"
                          >
                            View <ExternalLink size={12} />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
