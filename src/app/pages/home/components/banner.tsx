import React from "react";

const Banner = () => {
  return (
    <div className="bg-white">
      <div className="max-w-8xl mx-auto px-4 py-12 md:py-20 flex justify-center">
        {/* Responsive container */}
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-center">
          {/* Image */}
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
            alt="Developers working"
            className="w-full md:w-auto h-64 md:h-[430px] object-cover rounded-bl-[30px] md:rounded-bl-[30px] rounded-tr-[50px] md:rounded-tr-[30px]  shadow-lg md:ml-40"
          />

          {/* Card */}
          <div
            className="
              bg-[#f9f9f9] p-6 md:p-10 rounded-tr-[30px] md:rounded-tr-[50px]  shadow-lg max-w-sm
              mt-6 md:mt-0
              md:absolute md:top-1/2 md:-translate-y-1/2 md:-left-24
            "
          >
            <h1 className="text-lg md:text-2xl font-bold text-[#1d2351] leading-snug">
              Building dev team,
              <br className="hidden md:block" />
              Quickly and
              <br className="hidden md:block" />
              Affordably
            </h1>
            <p className="text-gray-800 mt-4 text-sm md:text-base">
              We specialize in helping you build a team of expert developers,
              testers, and leaders. We are set up to deliver long-term solutions
              or scale to different needs quickly.
            </p>
            <button className="bg-yellow-500 mt-6 text-gray-900 px-5 py-2 rounded-md font-medium hover:bg-yellow-600 transition">
              Build a team →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
