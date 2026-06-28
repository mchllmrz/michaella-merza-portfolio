import React from 'react';
import { useEffect } from 'react';

function LoadingScreen({ introState, handleEnvelopeClick }) {
  useEffect(() => {
    if (introState !== 'done') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => { document.body.style.overflow = 'unset'; }
  }, [introState]);

  if (introState === 'done') return null;

  return (
    <div 
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#2A2522] overflow-hidden transition-transform duration-1000 ease-in-out ${
        introState === 'transitioning' ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div 
        className="relative w-80 h-52 cursor-pointer group"
        onClick={handleEnvelopeClick}
      >
        <div className={`absolute -top-12 w-full text-center text-[#F5F2EB]/50 font-serif italic transition-opacity duration-500 ${introState === 'sealed' ? 'opacity-100' : 'opacity-0'}`}>
          Click to open
        </div>

        <div className="absolute inset-0 bg-[#d4c6b3] rounded-sm shadow-2xl"></div>

        <div 
          className={`absolute left-4 right-4 transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
            introState !== 'sealed' ? '-top-32 h-64 z-10' : 'top-2 h-48 z-0'
          }`}
        >
          <img 
            src="/assets/letter.png" 
            alt="Michaella's Resume Paper"
            className="w-full h-full object-fill z-0 pointer-events-none drop-shadow-md" 
          />

          <div className="absolute inset-0 z-10 p-6 flex flex-col items-center justify-center">
            <h2 className="font-fondamento text-2xl text-[#3A332C]">Michaella Merza</h2>
            <div className="w-12 h-[1px] bg-[#3A332C]/40 my-3"></div>
            <p className="font-jim text-xl text-[#3A332C]/80">UI/UX Designer</p>
            <p className="font-jim text-xl text-[#3A332C]/80">Front-End Developer</p>
            <p className="font-sans text-xs text-[#3A332C]/60 tracking-widest uppercase mt-2">Portfolio</p>

            <div className="absolute inset-2 z-[-1] bg-[#F5F2EB]/50 rounded-sm blur-[2px]"></div>
          </div>
        </div>

        <div className="absolute inset-0 z-20 pointer-events-none border-l-[160px] border-r-[160px] border-b-[100px] border-t-[108px] border-l-[#e3d7c5] border-r-[#e3d7c5] border-b-[#ebdacc] border-t-transparent rounded-sm"></div>

        <div 
          className={`absolute top-0 left-0 w-full z-30 origin-top transition-transform duration-700 ease-in-out ${
            introState !== 'sealed' ? 'rotate-x-180 opacity-0' : 'rotate-x-0'
          }`}
          style={{
            borderLeft: '160px solid transparent',
            borderRight: '160px solid transparent',
            borderTop: '110px solid #c8b9a6',
            transformStyle: 'preserve-3d',
            backfaceVisibility: 'hidden'
          }}
        >
          <div className="absolute -top-4 -left-6 w-12 h-12 bg-red-800 rounded-full shadow-lg flex items-center justify-center">
            <div className="w-10 h-10 border border-red-900 rounded-full flex items-center justify-center opacity-70">
              <span className="text-red-950 font-serif font-bold text-sm">M</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoadingScreen;