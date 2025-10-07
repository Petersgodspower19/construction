import Image from "next/image";
import React from "react";
import hero from "../../../public/assets/IMG_1463.jpeg";

function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center">
      {/* Background Image */}
      <Image
        src={hero}
        alt="Construction site"
        fill
        priority
        className="absolute top-0 left-0 w-full h-full object-cover"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight drop-shadow-lg">
          Building the Future, <span className="text-yellow-500">One Project</span> at a Time
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-200">
          Reliable construction solutions tailored to your vision.  
          We bring strength, precision, and trust to every build.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <button className="px-6 py-3 bg-yellow-500 text-black font-semibold rounded-lg shadow-md hover:bg-yellow-400 transition">
            Our Services
          </button>
          <button className="px-6 py-3 border border-gray-300 text-white font-semibold rounded-lg hover:bg-white/10 transition">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
