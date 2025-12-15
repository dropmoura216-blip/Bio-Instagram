import React, { useState, useEffect } from 'react';
import { MessageCircle, Youtube, Zap, Sparkles } from 'lucide-react';
import { SpeechBubble } from './components/SpeechBubble';
import { ComicButton } from './components/ComicButton';
import { HeroProduct } from './components/HeroProduct';

const App: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className={`min-h-screen flex flex-col items-center py-10 px-4 max-w-md mx-auto transition-opacity duration-500 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Header Profile Section - REVAMPED */}
      <header className="flex flex-col items-center mb-8 w-full relative z-10">
        
        {/* Logo Container with "Pop" Effect */}
        <div className="relative mb-6 group">
          {/* Yellow Burst Background */}
          <div className="absolute inset-0 bg-comic-yellow border-4 border-black rounded-[2rem] rotate-12 scale-110 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-transform group-hover:rotate-6 z-0"></div>
          
          {/* White Card Background */}
          <div className="absolute inset-0 bg-white border-4 border-black rounded-[2rem] -rotate-6 scale-110 z-0 transition-transform group-hover:-rotate-3"></div>
          
          {/* Avatar Image */}
          <div className="relative w-32 h-32 rounded-full border-4 border-black bg-white overflow-hidden z-10 shadow-sm group-hover:scale-105 transition-transform duration-300 ease-out">
            <img 
              src="https://i.postimg.cc/vZj9s78C/Whisk-84bf240e1a25fac84344af52fdcca52cdr.jpg" 
              alt="ComicBlend Logo" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Floating Sparkles */}
          <div className="absolute -top-6 -right-6 z-20 animate-bounce">
            <Sparkles className="w-10 h-10 text-comic-blue fill-white drop-shadow-[2px_2px_0_rgba(0,0,0,1)]" strokeWidth={2.5} />
          </div>
        </div>

        {/* Speech Bubble pointing UP to the avatar */}
        <div className="mb-4 w-full flex justify-center">
            <SpeechBubble text="Bem-vindo ao multiverso ComicBlend!" />
        </div>
        
        {/* Description Box - Narration Style */}
        <div className="relative px-6 py-3 bg-white border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,0.1)] rounded-lg transform -rotate-1 max-w-[300px]">
          <p className="text-center font-sans font-semibold text-gray-800 text-sm leading-tight">
            Quadrinhos independentes, arte sequencial e histórias que desafiam a realidade.
          </p>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="w-full flex flex-col gap-6 relative z-0">
        
        {/* Section Title */}
        <div className="flex items-center justify-center gap-2 mb-2">
          <Zap className="w-6 h-6 fill-comic-yellow text-black" />
          <h2 className="font-comic text-2xl tracking-wide uppercase rotate-1">Lançamento Exclusivo</h2>
          <Zap className="w-6 h-6 fill-comic-yellow text-black" />
        </div>

        {/* HERO PRODUCT - V de Corrupção */}
        <HeroProduct 
          title="O V de Corrupção"
          subtitle="Edição #1: A Saga Começa"
          imageUrl="https://i.postimg.cc/CKqvTx0C/supawork-71d053be40644a2d972a3aa2c7666421.png"
          badge="LANÇAMENTO"
          onClick={() => window.open('#', '_blank')}
        />

        {/* Divider */}
        <div className="w-full border-t-4 border-black border-dashed opacity-20 my-2"></div>

        {/* Section Title */}
        <div className="text-center mb-1 relative">
           <span className="bg-white px-3 py-1 font-comic text-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -rotate-1 inline-block">
             Fale Conosco
           </span>
        </div>

        {/* Social Links */}
        <ComicButton 
          icon={<MessageCircle size={24} />}
          label="WhatsApp Oficial"
          sublabel="Tire dúvidas e compre direto"
          color="green"
          onClick={() => window.open('https://wa.me/', '_blank')}
        />

        <ComicButton 
          icon={<Youtube size={24} />}
          label="Canal ComicBlend"
          sublabel="Análises, reviews e bastidores"
          color="red"
          onClick={() => window.open('https://youtube.com/', '_blank')}
        />
        
      </main>

      {/* Footer */}
      <footer className="mt-12 text-center pb-8">
        <div className="inline-block bg-black text-white px-4 py-1 font-comic text-lg -rotate-2 transform hover:rotate-0 transition-transform cursor-default">
          ComicBlend © 2024
        </div>
        <p className="text-[10px] font-sans text-gray-500 mt-4 uppercase tracking-widest font-bold">
          Arte e Rebeldia
        </p>
      </footer>

    </div>
  );
};

export default App;