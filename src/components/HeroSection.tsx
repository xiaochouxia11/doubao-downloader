
import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-1 bg-gray-100 rounded-full text-sm font-medium text-gray-700">
            全新发布
          </div>
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-gray-900 mb-6 animate-fadeInUp">
            AURA Air
          </h1>
          <p className="text-xl md:text-2xl font-light text-gray-600 mb-8 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
            重新定义吹发体验
          </p>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-12 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            智能温控 · 超高速气流 · 轻量设计
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
            <button className="px-8 py-4 bg-gray-900 text-white rounded-full text-lg font-medium hover:bg-gray-800 transition-all hover:scale-105 active:scale-95">
              购买 ¥1,999
            </button>
            <button className="px-8 py-4 text-gray-900 rounded-full text-lg font-medium hover:bg-gray-100 transition-all">
              进一步了解 →
            </button>
          </div>
        </div>

        <div className="relative mb-20 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
          <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white rounded-3xl"></div>
          <img
            src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=premium%20high-end%20hair%20dryer%20minimal%20design%20white%20and%20gold%20luxury%20product%20photography%20studio%20lighting%20apple%20style&image_size=square_hd"
            alt="AURA Air 高端吹风机"
            className="relative z-10 w-full max-w-4xl mx-auto rounded-3xl shadow-2xl"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
          <div>
            <div className="text-3xl font-semibold text-gray-900 mb-1">110,000</div>
            <div className="text-sm text-gray-500">转/分钟</div>
          </div>
          <div>
            <div className="text-3xl font-semibold text-gray-900 mb-1">390g</div>
            <div className="text-sm text-gray-500">超轻重量</div>
          </div>
          <div>
            <div className="text-3xl font-semibold text-gray-900 mb-1">50°C</div>
            <div className="text-sm text-gray-500">智能恒温</div>
          </div>
          <div>
            <div className="text-3xl font-semibold text-gray-900 mb-1">2年</div>
            <div className="text-sm text-gray-500">质保服务</div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
