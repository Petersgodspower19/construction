"use client";
import React, { useState } from "react";
import Image from "next/image";
import "react-image-lightbox/style.css";
import Lightbox from "react-image-lightbox";
import AOS from "aos";
import "aos/dist/aos.css";
import "react-image-lightbox/style.css";
import { useEffect } from "react";

// Temporary demo images — replace with yours
import proj1 from "../../../public/assets/lagos-residence.jpeg";
import proj2 from "../../../public/assets/commercial.jpg";
import proj3 from "../../../public/assets/duplex.jpeg";
import proj4 from "../../../public/assets/hotel.jpeg";
import proj5 from "../../../public/assets/office.jpeg";
import proj6 from "../../../public/assets/residence.jpeg";

const images = [
  { src: proj1, title: "Lagos Residence", location: "Lekki, Lagos" },
  { src: proj2, title: "Corporate Plaza", location: "Victoria Island" },
  { src: proj3, title: "Luxury Duplex", location: "Abuja" },
  { src: proj4, title: "Hotel Renovation", location: "Port Harcourt" },
  { src: proj5, title: "Office Expansion", location: "Ikeja, Lagos" },
  { src: proj6, title: "Modern Apartments", location: "Ibadan" },
];

function ProjectGallery() {
  const [isOpen, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <section className="py-14 bg-white" id="projects">
      <div className="max-w-6xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-10" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Our Recent Projects
          </h2>
          <p className="text-gray-500 mt-2 max-w-xl mx-auto">
            Explore some of the construction and renovation projects we've
            successfully delivered across Nigeria — blending innovation, quality,
            and design.
          </p>
        </div>

        {/* Image Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
          data-aos="fade-up"
        >
          {images.map((img, index) => (
            <div
              key={index}
              className="relative group cursor-pointer overflow-hidden rounded-xl shadow-sm"
              onClick={() => {
                setPhotoIndex(index);
                setIsOpen(true);
              }}
            >
              <Image
                src={img.src}
                alt={img.title}
                className="w-full h-44 md:h-60 object-cover transform transition duration-500 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-3">
                <h3 className="text-white text-lg font-semibold">
                  {img.title}
                </h3>
                <p className="text-gray-200 text-sm">{img.location}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {isOpen && (
          <Lightbox
            mainSrc={images[photoIndex].src.src}
            nextSrc={images[(photoIndex + 1) % images.length].src.src}
            prevSrc={
              images[(photoIndex + images.length - 1) % images.length].src.src
            }
            onCloseRequest={() => setIsOpen(false)}
            onMovePrevRequest={() =>
              setPhotoIndex(
                (photoIndex + images.length - 1) % images.length
              )
            }
            onMoveNextRequest={() =>
              setPhotoIndex((photoIndex + 1) % images.length)
            }
            imageTitle={images[photoIndex].title}
            imageCaption={images[photoIndex].location}
          />
        )}
      </div>
    </section>
  );
}

export default ProjectGallery;
