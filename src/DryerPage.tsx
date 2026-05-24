import { HeroDryer } from './components/HeroDryer';

export const DryerPage = () => {
  return (
    <div className="min-h-screen">
      <HeroDryer />
      
      {/* Extra Content for Scrolling */}
      <section className="h-screen bg-gradient-to-b from-black to-gray-900 flex items-center justify-center">
        <div className="text-center px-6">
          <h2 className="text-white text-3xl md:text-5xl font-light mb-8 tracking-wide">
            Discover More
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Scroll back up to see the product rotate
          </p>
        </div>
      </section>
    </div>
  );
};
