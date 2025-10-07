"use client";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const testimonials = [
  {
    username: "David Okoro",
    text: "BuildRight delivered our family home ahead of schedule and with outstanding quality. Their attention to detail was exceptional!",
    image: "https://randomuser.me/api/portraits/men/41.jpg",
    occupation: "Homeowner",
  },
  {
    username: "Grace Thompson",
    text: "Their project management was seamless — from design to execution. The entire team was professional and reliable throughout.",
    image: "https://randomuser.me/api/portraits/women/28.jpg",
    occupation: "Property Developer",
  },
  {
    username: "Samuel Adeyemi",
    text: "As an architect, I’ve collaborated with many builders, but BuildRight stands out for precision and craftsmanship.",
    image: "https://randomuser.me/api/portraits/men/64.jpg",
    occupation: "Architect Partner",
  },
  {
    username: "Emily Carter",
    text: "Our office renovation went smoothly and turned out beautifully. The BuildRight team truly understands client vision.",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    occupation: "Corporate Client",
  },
  {
    username: "Chinedu Obinna",
    text: "From consultation to completion, the BuildRight crew maintained clear communication and top-quality standards.",
    image: "https://randomuser.me/api/portraits/men/35.jpg",
    occupation: "Real Estate Investor",
  },
];

export default function Testimonials() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 1 } },
      { breakpoint: 1280, settings: { slidesToShow: 2 } },
    ],
  };

  return (
    <div className="w-full  py-16 px-4 md:px-12">
      <h2 className="text-2xl md:text-3xl font-semibold text-center text-gray-800 mb-10">
        What Our Clients Say
      </h2>
      <Slider {...settings} className="gap-6">
        {testimonials.map((t, i) => (
          <div key={i} className="px-3">
            <div className="bg-white p-6 rounded-2xl shadow-md flex flex-col h-full border border-gray-100">
              <p className="text-gray-700 mb-6 flex-1 italic leading-relaxed">
                “{t.text}”
              </p>
              <div className="flex items-center mt-auto">
                <img
                  loading="lazy"
                  src={t.image}
                  alt={t.username}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {t.username}
                  </h3>
                  <p className="text-sm text-[#e6a800]">{t.occupation}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
