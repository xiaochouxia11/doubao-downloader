
import React from 'react';
import { Wind, Thermometer, Feather, Shield, Zap, Sparkles } from 'lucide-react';

const ProductFeatures: React.FC = () => {
  const features = [
    {
      icon: Wind,
      title: '超高速气流',
      description: '110,000转/分钟的高速无刷马达，带来强劲气流，快速干发'
    },
    {
      icon: Thermometer,
      title: '智能温控',
      description: '每秒100次温度检测，恒定50°C温和吹发，减少热损伤'
    },
    {
      icon: Feather,
      title: '轻量设计',
      description: '仅390g的机身重量，长时间使用也不会感到疲惫'
    },
    {
      icon: Shield,
      title: '双重保护',
      description: '过热保护+过载保护，安全使用更放心'
    },
    {
      icon: Zap,
      title: '高效节能',
      description: '采用先进的直流无刷电机，能耗降低40%'
    },
    {
      icon: Sparkles,
      title: '负离子护发',
      description: '释放百万级负离子，闭合毛鳞片，让秀发更柔顺'
    }
  ];

  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 mb-4">
            卓越性能
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            每一个细节都为更好的体验而设计
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow animate-fadeInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-gray-700" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProductFeatures;
