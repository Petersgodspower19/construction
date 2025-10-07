"use client";
import React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import img1 from "../../../public/assets/residential-construction.jpg";
import img2 from "../../../public/assets/commercial.jpg";
import img3 from "../../../public/assets/remodelling.png";
import img4 from "../../../public/assets/project-management.jpg";
import img5 from "../../../public/assets/architecture.png";

const services = [
  {
    id: 1,
    title: "Residential Construction",
    desc: "We build durable, energy-efficient homes that combine comfort, functionality, and timeless design — tailored to your lifestyle.",
    img: img1,
  },
  {
    id: 2,
    title: "Commercial Projects",
    desc: "From office spaces to retail complexes, we deliver modern, sustainable buildings that meet industry standards and exceed expectations.",
    img: img2,
  },
  {
    id: 3,
    title: "Remodeling & Renovation",
    desc: "Transform existing spaces with precision and style. We breathe new life into homes and commercial properties, from interiors to full facelifts.",
    img: img3,
  },
  {
    id: 4,
    title: "Project Management",
    desc: "Our team ensures your project is completed on time, within budget, and to the highest standards — from planning to final delivery.",
    img: img4,
  },
  {
    id: 5,
    title: "Architectural Design",
    desc: "Creative, functional, and forward-thinking designs that turn your vision into blueprints for success.",
    img: img5,
  },
];

function ServiceCard({ service, reverse }) {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1.2 1"],
  });

  // Flip + fade in effect
  const rotateY = useTransform(scrollYProgress, [0, 1], [45, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const translateY = useTransform(scrollYProgress, [0, 1], [100, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, rotateY, y: translateY }}
      className={`relative hidden lg:flex flex-col lg:flex-row ${
        reverse ? "lg:flex-row-reverse" : ""
      } w-full min-h-[80vh] perspective`}
    >
      {/* Image Side */}
      <div className="relative w-full lg:w-1/2 h-[350px] lg:h-auto">
        <Image
          src={service.img}
          alt={service.title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40 lg:bg-black/30" />
      </div>

      {/* Text Side */}
      <div className="flex items-center justify-center bg-gray-50 lg:w-1/2 px-6 lg:px-16 py-10">
        <div className="max-w-xl text-center lg:text-left">
          <h3 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            {service.title}
          </h3>
          <p className="text-gray-600 leading-relaxed mb-6">{service.desc}</p>
          <button className="px-6 py-3 bg-yellow-600 text-white rounded-full hover:bg-yellow-700 transition">
            Learn More
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function ServicesDesktop() {
  return (
    <section className="w-full overflow-hidden">
      {services.map((service, index) => (
        <ServiceCard
          key={service.id}
          service={service}
          reverse={index % 2 !== 0}
        />
      ))}
    </section>
  );
}

export default ServicesDesktop;
