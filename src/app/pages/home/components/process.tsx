import React from "react";
import { FaComments, FaCog, FaHandshake, FaAward } from "react-icons/fa";

const Process = () => {
  const steps = [
    {
      number: "01",
      title: "YOU ASK",
      icon: <FaComments className="text-white text-5xl" />,
    },
    {
      number: "02",
      title: "WE PROCEED",
      icon: <FaCog className="text-white text-5xl" />,
    },
    {
      number: "03",
      title: "Negotiate",
      icon: <FaHandshake className="text-white text-5xl" />,
    },
    {
      number: "04",
      title: "YOU GET",
      icon: <FaAward className="text-white text-5xl" />,
    },
  ];

  return (
    <div className="bg-gradient-to-r from-orange-500 to-yellow-400 py-16 text-center">
      <h4 className="text-white text-sm uppercase tracking-wide">How to Start</h4>
      <h2 className="text-white text-3xl font-bold mt-2">Easy Process</h2>
      <p className="text-white max-w-md mx-auto mt-2 text-sm">
        We specialize in helping you build a team of expert developers, testers, and leaders.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mt-10 max-w-5xl mx-auto">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center text-white">
            {step.icon}
            <span className="mt-4 text-lg font-semibold">{step.number}</span>
            <span className="mt-1 text-sm">{step.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Process;
