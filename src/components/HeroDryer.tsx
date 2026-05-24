import { useEffect, useState } from 'react';

export const HeroDryer = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const rotation = Math.min(scrollY * 0.05, 15);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 via-black to-black" />

      {/* Breathing Glow Effect */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div 
          className="absolute w-[600px] h-[600px] rounded-full opacity-30 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
            animation: 'breathing 4s ease-in-out infinite'
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6">
        {/* Brand Text */}
        <div className="mb-16 text-center">
          <p className="text-gray-500 text-sm tracking-[0.3em] uppercase mb-4">
            Next Generation
          </p>
          <h1 className="text-white text-5xl md:text-7xl font-light tracking-tight">
            AEROFLOW
          </h1>
        </div>

        {/* Product Display */}
        <div className="relative mb-20">
          {/* Product Glow */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div 
              className="w-[400px] h-[400px] rounded-full opacity-20 blur-2xl"
              style={{
                background: 'radial-gradient(circle, rgba(180,180,180,0.5) 0%, transparent 60%)',
                animation: 'breathing 3.5s ease-in-out infinite'
              }}
            />
          </div>

          {/* Product Image Container */}
          <div 
            className="relative z-10 transition-transform duration-700 ease-out"
            style={{
              transform: `rotateY(${rotation}deg) rotateX(${rotation * 0.3}deg)`,
              transformStyle: 'preserve-3d'
            }}
          >
            {/* Dryer Image - Using a placeholder with metallic gradient */}
            <div className="relative w-[280px] h-[450px] md:w-[380px] md:h-[580px]">
              {/* Metallic Reflection */}
              <div className="absolute inset-0 rounded-full opacity-40"
                   style={{
                     background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 30%, transparent 50%)'
                   }}
              />

              {/* Dryer Body - Stylized representation */}
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Main Body */}
                <div className="relative">
                  {/* Handle */}
                  <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-16 h-40 rounded-full"
                       style={{
                         background: 'linear-gradient(90deg, #3a3a3a 0%, #6a6a6a 50%, #3a3a3a 100%)',
                         boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5), 0 0 30px rgba(255,255,255,0.1)'
                       }}
                  />

                  {/* Main Dryer Head */}
                  <div className="w-48 h-28 rounded-full relative"
                       style={{
                         background: 'linear-gradient(135deg, #2a2a2a 0%, #5a5a5a 40%, #3a3a3a 100%)',
                         boxShadow: '0 10px 40px rgba(0,0,0,0.5), inset 0 -5px 20px rgba(0,0,0,0.3), inset 0 5px 20px rgba(255,255,255,0.1)'
                       }}
                  >
                    {/* Front Grill */}
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 w-20 h-20 rounded-full"
                         style={{
                           background: 'radial-gradient(circle, #1a1a1a 0%, #3a3a3a 100%)',
                           boxShadow: 'inset 0 0 20px rgba(0,0,0,0.8)'
                         }}
                    >
                      {/* Grill Lines */}
                      <div className="absolute inset-2 rounded-full border border-gray-600/30" />
                      <div className="absolute inset-4 rounded-full border border-gray-600/20" />
                      <div className="absolute inset-6 rounded-full border border-gray-600/10" />
                    </div>

                    {/* Control Buttons */}
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col gap-2">
                      <div className="w-3 h-3 rounded-full bg-gray-500 shadow-inner" />
                      <div className="w-3 h-3 rounded-full bg-gray-600 shadow-inner" />
                    </div>

                    {/* Metallic Highlight */}
                    <div className="absolute inset-0 rounded-full overflow-hidden">
                      <div className="absolute -top-1/2 left-1/4 w-1/2 h-full opacity-30"
                           style={{
                             background: 'linear-gradient(180deg, rgba(255,255,255,0.3) 0%, transparent 100%)',
                             transform: 'rotate(-20deg)'
                           }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <div className="text-center max-w-2xl">
          <h2 className="text-white text-2xl md:text-3xl font-light mb-6 tracking-wide">
            Precision Engineering
          </h2>
          <p className="text-gray-400 text-sm md:text-base tracking-wide leading-relaxed">
            Engineered for perfection. Experience the future of hair care.
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2">
            <span className="text-gray-500 text-xs tracking-[0.2em] uppercase">
              Scroll
            </span>
            <div className="w-px h-12 bg-gradient-to-b from-gray-500 to-transparent" />
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes breathing {
          0%, 100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.4;
            transform: scale(1.1);
          }
        }
      `}</style>
    </section>
  );
};
