"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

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

function ServiceMobile() {
  return (
    <section className="w-full lg:hidden bg-gray-50 py-10">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Our Services
      </h2>

      <div className="flex flex-col gap-10 px-4">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-md overflow-hidden"
          >
            {/* Image */}
            <div className="relative w-full h-56">
              <Image
                src={service.img}
                alt={service.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Text */}
            <div className="p-5 text-center">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {service.desc}
              </p>
              <button className="px-5 py-2 bg-yellow-500
               text-white rounded-[6px] w-full hover:bg-yellow-700 transition">
                Learn More
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default ServiceMobile;
