import React from 'react';

interface SpeechBubbleProps {
  text: string;
  className?: string;
}

export const SpeechBubble: React.FC<SpeechBubbleProps> = ({ text, className = '' }) => {
  return (
    <div className={`relative max-w-[280px] group ${className}`}>
      {/* 
        The Tail (Arrow) pointing UP towards the avatar.
        We use a rotated square to create the triangle effect.
        It has a white background to cover the bubble border, creating a seamless merge.
      */}
      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-t-4 border-l-4 border-black transform rotate-45 z-20"></div>

      {/* Main Bubble Body */}
      <div className="bg-white border-4 border-black px-6 py-4 rounded-[20px] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative z-10 transform transition-transform duration-300 hover:scale-105 hover:-rotate-1">
        <h1 className="font-comic text-xl md:text-2xl text-center leading-none tracking-wide text-black uppercase">
          {text}
        </h1>
      </div>
    </div>
  );
};