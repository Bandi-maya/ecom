"use client";

import React from 'react';

const PremiumLuxuryLoader = () => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FCFBF8] backdrop-blur-2xl">
      <style>{`
        @keyframes reveal-text {
          0% { clip-path: inset(100% 0 0 0); transform: translateY(10px); opacity: 0; }
          100% { clip-path: inset(0 0 0 0); transform: translateY(0); opacity: 1; }
        }

        @keyframes line-expand {
          0% { width: 0%; opacity: 0; }
          50% { width: 100%; opacity: 1; }
          100% { width: 0%; opacity: 0; }
        }

        @keyframes subtle-pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.05); }
        }

        @keyframes dragon-line-1 {
          0% { transform: translate(-50%, -50%) rotate(0deg) scale(1); }
          50% { transform: translate(-50%, -50%) rotate(180deg) scale(1.05); }
          100% { transform: translate(-50%, -50%) rotate(360deg) scale(1); }
        }

        @keyframes dragon-line-2 {
          0% { transform: translate(-50%, -50%) rotate(0deg) scale(1); }
          50% { transform: translate(-50%, -50%) rotate(-180deg) scale(1.05); }
          100% { transform: translate(-50%, -50%) rotate(-360deg) scale(1); }
        }

        @keyframes dragon-pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.8; }
        }

        .gold-gradient-text {
          background: linear-gradient(to right, #AF8B45, #D4AF37, #AF8B45);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>

      <div className="relative flex flex-col items-center">
        {/* Dragon-inspired Circular Design */}
        <div className="relative mb-8 h-20 w-20 flex items-center justify-center">
          {/* Outer Gold Ring with Dragon Scale Pattern */}
          <div className="absolute inset-0 rounded-full border-[0.8px] border-[#D4AF37]/40 animate-[subtle-pulse_3s_ease-in-out_infinite]">
            {/* Dragon Scale Pattern around the ring */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-1.5 bg-[#D4AF37]/50 rounded-full" />
            <div className="absolute top-1.5 right-3 w-[1px] h-1.5 bg-[#D4AF37]/50 rounded-full" />
            <div className="absolute bottom-1.5 left-3 w-[1px] h-1.5 bg-[#D4AF37]/50 rounded-full" />
            <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[1px] h-1.5 bg-[#D4AF37]/50 rounded-full" />
          </div>
          
          {/* Dragon Intertwined Lines Design */}
          <div className="relative h-12 w-12">
            {/* First Dragon Line (Gold) - Serpentine Curve */}
            <div className="absolute top-1/2 left-1/2 h-full w-full animate-[dragon-line-1_8s_ease-in-out_infinite]">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
                {/* Dragon body curve 1 */}
                <div className="absolute top-0 left-0 w-6 h-6 border-t-[1.5px] border-l-[1.5px] border-[#D4AF37] rounded-tl-full opacity-70" />
                {/* Dragon body curve 2 */}
                <div className="absolute top-0 right-0 w-6 h-6 border-t-[1.5px] border-r-[1.5px] border-[#D4AF37] rounded-tr-full opacity-70" />
                {/* Dragon body curve 3 */}
                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-[1.5px] border-l-[1.5px] border-[#D4AF37] rounded-bl-full opacity-70" />
                {/* Dragon body curve 4 */}
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-[1.5px] border-r-[1.5px] border-[#D4AF37] rounded-br-full opacity-70" />
                
                {/* Dragon head/end point */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-[dragon-pulse_2s_ease-in-out_infinite]" />
              </div>
            </div>

            {/* Second Dragon Line (Black) - Intertwined Serpentine Curve */}
            <div className="absolute top-1/2 left-1/2 h-full w-full animate-[dragon-line-2_8s_ease-in-out_infinite]">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
                {/* Intertwined curve 1 */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-8 border-t-[1.2px] border-black/80 rounded-t-full" 
                  style={{ clipPath: 'inset(0 25% 50% 25%)' }} />
                {/* Intertwined curve 2 */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-8 border-b-[1.2px] border-black/80 rounded-b-full" 
                  style={{ clipPath: 'inset(50% 25% 0 25%)' }} />
                {/* Intertwined curve 3 */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 border-l-[1.2px] border-black/80 rounded-l-full" 
                  style={{ clipPath: 'inset(25% 50% 25% 0)' }} />
                {/* Intertwined curve 4 */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 border-r-[1.2px] border-black/80 rounded-r-full" 
                  style={{ clipPath: 'inset(25% 0 25% 50%)' }} />
                
                {/* Dragon head/end point */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-black/70 rounded-full animate-[dragon-pulse_2s_ease-in-out_infinite]" 
                  style={{ animationDelay: '1s' }} />
              </div>
            </div>

            {/* Central Orb */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-gradient-to-br from-[#D4AF37] to-black/70 rounded-full" />
          </div>
        </div>

        {/* Brand Container */}
        <div className="relative flex flex-col items-center">
          {/* Animated Text Reveal */}
          <h1 className="text-[12px] font-bold tracking-[0.8em] text-[#1A1A1A] uppercase overflow-hidden leading-none pb-3">
            <span className="inline-block animate-[reveal-text_1.5s_cubic-bezier(0.77,0,0.175,1)_infinite_alternate]">
              Stem Park
            </span>
          </h1>

          {/* Golden Underline Animation */}
          <div className="relative w-48 h-[1px] bg-black/5 overflow-hidden">
            <div className="absolute inset-0 mx-auto h-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent animate-[line-expand_3s_ease-in-out_infinite]" />
          </div>
        </div>

        {/* Minimal Status */}
        <p className="mt-8 text-[7px] font-light tracking-[0.5em] text-gray-400 uppercase italic">
          Collection 2024
        </p>
      </div>

      {/* Frame Accents - Ultra Thin Gold Borders */}
      <div className="absolute top-8 left-8 h-12 w-[1px] bg-[#D4AF37]/20" />
      <div className="absolute top-8 left-8 w-12 h-[1px] bg-[#D4AF37]/20" />
      
      <div className="absolute bottom-8 right-8 h-12 w-[1px] bg-[#D4AF37]/20" />
      <div className="absolute bottom-8 right-8 w-12 h-[1px] bg-[#D4AF37]/20" />
    </div>
  );
};

export default PremiumLuxuryLoader;