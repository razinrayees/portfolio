import React from 'react';
import { scrollToSection } from '../../lib/utils';
import { useSite } from '../../lib/SiteContext';

export function Footer() {
  const { data } = useSite();
  if (!data) return null;
  const { email, linkedin, github } = data.contact;

  const navigationItems = [
    { label: 'Home', href: '#' },
    { label: 'About Me', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact Me', href: '#contact' },
  ];

  const connectItems = [
    { label: 'Email', href: `mailto:${email}` },
    { label: 'GitHub', href: github, external: true },
    { label: 'LinkedIn', href: linkedin, external: true },
  ];

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      scrollToSection(href);
    }
  };

  return (
    <footer className="bg-black text-white px-8 py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 items-start">

        {/* Left: Let's connect + logo */}
        <div className="flex flex-col gap-6">
          <p className="font-['Be_Vietnam'] font-normal text-[32px] leading-[110%]">
            Let's connect
          </p>
          <a
            href="#"
            onClick={handleClick}
            className="font-['Be_Vietnam'] font-semibold text-[64px] leading-[100%] tracking-[-0.04em]"
          >
            {data.hero.logoText || 'rr.'}
          </a>
        </div>

        {/* Middle: Sections */}
        <div>
          <h3 className="font-['Be_Vietnam'] font-semibold text-[13px] tracking-[0.18em] text-neutral-500 mb-8 uppercase">
            Sections
          </h3>
          <ul className="space-y-5">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleClick}
                  className="font-['Be_Vietnam'] font-semibold text-[28px] leading-[100%] tracking-[-0.04em] hover:text-neutral-400 transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Connect with me */}
        <div>
          <h3 className="font-['Be_Vietnam'] font-semibold text-[13px] tracking-[0.18em] text-neutral-500 mb-8 uppercase">
            Connect With Me
          </h3>
          <ul className="space-y-5">
            {connectItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="font-['Be_Vietnam'] font-semibold text-[28px] leading-[100%] tracking-[-0.04em] hover:text-neutral-400 transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </footer>
  );
}
