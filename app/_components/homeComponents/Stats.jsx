"use client"
import React from "react";
import CountUp from "react-countup";

function Stats() {
  const stats = [
    { id: 1, label: "Completed Projects", value: 120 },
    { id: 2, label: "Happy Clients", value: 85 },
    { id: 3, label: "Years of Experience", value: 15 },
    { id: 4, label: "Expert Engineers", value: 40 },
  ];

  return (
    <div className="bg-white py-16 px-6 md:px-12">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-10">
          Our Track Record of Excellence
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col items-center">
              <h3 className="text-4xl md:text-5xl font-bold text-[#e6a800]">
                <CountUp end={stat.value} duration={3} />+
              </h3>
              <p className="text-gray-700 font-medium mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Stats;
