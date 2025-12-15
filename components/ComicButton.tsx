import React from 'react';

interface ComicButtonProps {
  label: string;
  sublabel?: string;
  icon?: React.ReactNode;
  color: 'red' | 'green' | 'blue' | 'yellow' | 'white';
  onClick: () => void;
}

export const ComicButton: React.FC<ComicButtonProps> = ({ 
  label, 
  sublabel, 
  icon, 
  color, 
  onClick 
}) => {
  
  const colorMap = {
    red: 'bg-comic-red hover:bg-red-600 text-white',
    green: 'bg-[#25D366] hover:bg-[#128C7E] text-white', // WhatsApp Green
    blue: 'bg-comic-blue hover:bg-blue-500 text-white',
    yellow: 'bg-comic-yellow hover:bg-yellow-400 text-black',
    white: 'bg-white hover:bg-gray-50 text-black'
  };

  return (
    <button
      onClick={onClick}
      className={`
        w-full relative group
        flex items-center justify-between
        p-4 rounded-lg
        border-4 border-black
        shadow-comic hover:shadow-comic-hover active:shadow-comic-active
        transform hover:-translate-y-1 hover:-translate-x-1 active:translate-y-0 active:translate-x-0
        transition-all duration-200 ease-out
        ${colorMap[color]}
      `}
    >
      <div className="flex items-center gap-4 z-10 relative">
        {icon && (
          <div className="bg-white border-2 border-black p-2 rounded-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-black">
            {icon}
          </div>
        )}
        <div className="flex flex-col items-start text-left">
          <span className="font-comic text-xl tracking-wide uppercase leading-none">
            {label}
          </span>
          {sublabel && (
            <span className={`font-sans text-xs font-semibold mt-1 opacity-90 ${color === 'yellow' || color === 'white' ? 'text-gray-800' : 'text-white'}`}>
              {sublabel}
            </span>
          )}
        </div>
      </div>
      
      {/* Arrow indicator */}
      <div className="opacity-0 group-hover:opacity-100 transition-opacity -rotate-45">
        <div className="border-t-4 border-r-4 border-current w-3 h-3 transform rotate-45"></div>
      </div>
    </button>
  );
};