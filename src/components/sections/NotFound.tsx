import React from 'react';
import { Button } from '../ui/Button';

export function NotFound() {
  return (
    <div className="min-h-screen bg-white text-black flex flex-col justify-center px-8">
      <div className="max-w-7xl mx-auto w-full">
        <p className="font-['Be_Vietnam'] font-semibold text-sm tracking-[0.2em] uppercase text-gray-400 mb-6">
          Error 404
        </p>
        <h1 className="font-['Be_Vietnam'] font-semibold text-[60px] md:text-[120px] leading-[1] mb-6">
          NOT<br />FOUND.
        </h1>
        <p className="font-['Be_Vietnam'] font-semibold text-[18px] md:text-[24px] leading-[1.3] max-w-lg text-gray-500 mb-12">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Button onClick={() => (window.location.href = '/')}>
          GO HOME
        </Button>
      </div>
    </div>
  );
}
