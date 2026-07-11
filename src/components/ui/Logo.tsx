import React from 'react';
import { useSite } from '../../lib/SiteContext';

export function Logo() {
  const { data } = useSite();
  return (
    <a href="#" className="font-['Be_Vietnam'] font-semibold text-[30px] leading-[100%]">
      {data?.hero.logoText || 'rr.'}
    </a>
  );
}
