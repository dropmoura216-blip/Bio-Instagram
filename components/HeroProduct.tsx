import React from 'react';
import { ArrowRight, Star } from 'lucide-react';

interface HeroProductProps {
  title: string;
  subtitle: string;
  imageUrl: string;
  badge?: string;
  onClick: () => void;
}

export const HeroProduct: React.FC<HeroProductProps> = ({
  title,
  subtitle,
  imageUrl,
  badge,
  onClick
}) => {
  return (
    <div 
      onClick={onClick}
      className="group relative w-full bg-white border-4 border-black rounded-lg shadow-comic hover:shadow-comic-hover transform hover:-translate-y-1 hover:-translate-x-1 transition-all duration-200 cursor-pointer overflow-hidden"
    >
      {/* Badge */}
      {badge && (
        <div className="absolute top-4 -right-8 bg-comic-blue border-y-2 border-black text-white font-comic py-1 px-10 transform rotate-45 z-20 shadow-sm text-sm tracking-wider">
          {badge}
        </div>
      )}

      {/* Image Area - Updated to preserve aspect ratio and show full image */}
      <div className="relative w-full bg-black border-b-4 border-black overflow-hidden">
        <img 
          src={imageUrl} 
          alt={title} 
          loading="eager"
          fetchPriority="high"
          className="w-full h-auto block object-contain" 
        />
        {/* Subtle gradient at bottom for star visibility, if needed */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
        
        {/* Rating */}
        <div className="absolute bottom-2 left-2 flex gap-0.5 z-10">
          {[1, 2, 3, 4, 5].map((i) => (
             <Star key={i} className="w-4 h-4 fill-comic-yellow text-black" />
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-5 flex flex-col items-center text-center bg-comic-paper">
        <h3 className="font-comic text-3xl leading-none mb-1 text-black group-hover:text-comic-blue transition-colors">
          {title}
        </h3>
        <p className="font-sans font-semibold text-gray-600 mb-6 text-sm uppercase tracking-wide">
          {subtitle}
        </p>

        {/* CTA Button */}
        <div className="w-full bg-comic-blue text-white font-comic text-xl py-3 border-2 border-black shadow-[2px_2px_0px_0px_#000000] flex items-center justify-center gap-2 group-active:translate-y-1 group-active:translate-x-1 group-active:shadow-none transition-all hover:bg-blue-500">
          CONFERIR
          <ArrowRight size={24} />
        </div>
      </div>
    </div>
  );
};