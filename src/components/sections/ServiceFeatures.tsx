import React from 'react';
import { Mail, Shield, Users, Zap, Globe, Headphones as HeadphonesIcon } from 'lucide-react';
import { useSite } from '../../lib/SiteContext';

const ICONS = [Mail, Shield, Users, Zap, Globe, HeadphonesIcon];

export function ServiceFeatures() {
  const { data } = useSite();
  const { title, items } = data.service.features;

  return (
    <section id="features" className="py-32 px-6 bg-gradient-to-r from-blue-400 to-cyan-400">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-['Be_Vietnam'] font-semibold text-[40px] leading-[100%] text-white text-center mb-16">
          {title}
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((feature, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-8 text-white">
                <Icon size={48} className="mb-6" />
                <h3 className="font-['Be_Vietnam'] font-semibold text-[24px] leading-[100%] mb-4">
                  {feature.title}
                </h3>
                <p className="font-['Be_Vietnam'] font-normal text-[18px] leading-[140%]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
