import React from "react";
import purposeImg from "../assets/purpose.jpg";
import visionImg from "../assets/vision.jpg";

function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 px-5 sm:px-8 space-y-28 md:space-y-36">

      {/* AMBIENT GLOW */}
      <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] bg-emerald-400/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-[-10%] w-[500px] h-[500px] bg-emerald-500/10 blur-[150px] rounded-full pointer-events-none" />

      {/* 1. OUR PURPOSE */}
      <div className="relative max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* TEXT */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-emerald-400" />
              <span className="text-emerald-800 font-bold tracking-[0.25em] uppercase text-xs">
                Our Purpose
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 leading-[1.1] tracking-[-0.03em]">
              Our Planet.{" "}
              <span className="text-emerald-800 font-serif italic font-normal">
                Our Responsibility.
              </span>
            </h2>

            <p className="mt-8 text-lg sm:text-xl text-slate-600 leading-relaxed font-normal">
              The future of industry and the future of our planet are interconnected. We believe meaningful progress comes from rethinking how businesses operate, innovate, and grow.
            </p>
          </div>

          {/* IMAGE */}
          <div className="relative flex justify-center">
            <div className="relative w-full max-w-xl group overflow-hidden rounded-3xl border border-emerald-100/60 shadow-xl bg-white/40 backdrop-blur-sm">
              <img
                src={purposeImg}
                alt="Our Purpose — Our Planet, Our Responsibility"
                className="w-full h-[340px] sm:h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

        </div>
      </div>

      {/* 2. OUR VISION */}
      <div className="relative max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* IMAGE (Alternating layout on large screens) */}
          <div className="relative flex justify-center order-2 lg:order-1">
            <div className="relative w-full max-w-xl group overflow-hidden rounded-3xl border border-emerald-100/60 shadow-xl bg-white/40 backdrop-blur-sm">
              <img
                src={visionImg}
                alt="Our Vision — A World Where Progress and Sustainability Move Together"
                className="w-full h-[340px] sm:h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          {/* TEXT */}
          <div className="flex flex-col order-1 lg:order-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-emerald-400" />
              <span className="text-emerald-800 font-bold tracking-[0.25em] uppercase text-xs">
                Our Vision
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 leading-[1.1] tracking-[-0.03em]">
              A World Where{" "}
              <span className="text-emerald-800 font-serif italic font-normal">
                Progress and Sustainability
              </span>{" "}
              Move Together.
            </h2>

            <p className="mt-8 text-lg sm:text-xl text-slate-600 leading-relaxed font-normal">
              We envision a future where environmental responsibility is embedded into every decision, where innovation drives efficiency, and where industries grow with a smaller environmental footprint.
            </p>
          </div>

        </div>
      </div>

    </section>
  );
}

export default About;
