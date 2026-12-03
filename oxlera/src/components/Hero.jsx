import React from "react";
import worldMap from "../assets/world_map.png";

function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-[140px] pb-24">
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

        {/* LEFT */}
        <div className="flex flex-col">

          <h1 className="text-6xl md:text-7xl lg:text-[84px] font-semibold text-slate-900 leading-[1.05] tracking-tight font-serif italic">
            Measure.
            <br />
            Reduce.
            <br />
            <span className="text-emerald-800 not-italic font-normal">
              Transform.
            </span>
          </h1>

          <p className="mt-10 max-w-xl text-xl text-stone-600 leading-relaxed">
            Integrating sustainability expertise, carbon intelligence and industrial innovation to build a sustainable, low-carbon future.
          </p>
        </div>

        {/* RIGHT */}
        <div className="relative flex justify-center items-center">
          <div className="relative w-full max-w-[560px] flex items-center justify-center">
            {/* Ambient glow */}
            <div className="absolute w-[400px] h-[400px] bg-emerald-400/20 blur-3xl rounded-full pointer-events-none" />

            <img
              src={worldMap}
              alt="Sustainability - Nature and Carbon Intelligence"
              className="relative z-10 w-full object-contain drop-shadow-2xl transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
