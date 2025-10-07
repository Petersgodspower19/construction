import React from "react";
// import video from "../../../public/assets/vid1.mp4";

export default function AboutSection() {
  return (
    <section
      aria-labelledby="about-heading"
      className="w-full bg-white text-gray-900 py-20 md:py-15"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10">
        {/* Video side */}
        <div className="md:w-1/2 w-full rounded-2xl overflow-hidden shadow-lg">
          <video
            className="w-full h-[300px] md:h-[400px] object-cover"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src="/assets/vid1.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Text side */}
        <div className="md:w-1/2 w-full space-y-6">
          <h2
            id="about-heading"
            className="text-3xl md:text-4xl font-extrabold leading-tight"
          >
            What we do
          </h2>
          <p className="text-lg md:text-xl text-yellow-300 font-semibold">
            Solutions made for your needs
          </p>

          <div className="space-y-4 text-gray-800">
            <p>
              Our team is committed to delivering high-quality services tailored
              to your needs. With years of experience and a passion for
              excellence, we focus on creating solutions that truly make a
              difference. We believe in building strong relationships based on
              trust and clear communication.
            </p>

            <p>
              We pride ourselves on offering personalized support that helps you
              reach your goals. Every project is approached with dedication and
              attention to detail, ensuring the best possible outcome. Our focus
              is always on quality, reliability, and client satisfaction.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#contact"
                className="inline-block rounded-lg bg-yellow-400 text-black font-semibold px-5 py-3 shadow-lg hover:opacity-95"
              >
                Get in touch
              </a>

              <a
                href="#services"
                className="inline-block mt-3 sm:mt-0 rounded-lg border border-yellow-400 px-5 py-3 text-yellow-400 hover:bg-yellow-400 hover:text-black transition"
              >
                Our services
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
