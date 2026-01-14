"use client";
import React, { useEffect, useRef } from "react";

const Technologies = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const techs = [
    {
      name: "React",
      img: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
    },
    {
      name: "Angular",
      img: "https://angular.io/assets/images/logos/angular/angular.svg",
    },
    {
      name: "Next.js",
      img: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Nextjs-logo.svg",
    },
    {
      name: "React Native",
      img: "https://reactnative.dev/img/header_logo.svg",
    },
    {
      name: "PHP",
      img: "https://upload.wikimedia.org/wikipedia/commons/2/27/PHP-logo.svg",
    },
    { name: "Node.js", img: "https://nodejs.org/static/images/logo.svg" },
    {
      name: "JavaScript",
      img: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png",
    },
    {
      name: "MongoDB",
      img: "https://upload.wikimedia.org/wikipedia/commons/9/93/MongoDB_Logo.svg",
    },
    {
      name: "WordPress",
      img: "https://upload.wikimedia.org/wikipedia/commons/9/98/WordPress_blue_logo.svg",
    },
    {
      name: "Flutter",
      img: "https://upload.wikimedia.org/wikipedia/commons/1/17/Google-flutter-logo.png",
    },
    {
      name: "HTML5",
      img: "https://upload.wikimedia.org/wikipedia/commons/6/61/HTML5_logo_and_wordmark.svg",
    },
    {
      name: "CSS3",
      img: "https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg",
    },
    {
      name: "Python",
      img: "https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg",
    },
    {
      name: "Django",
      img: "https://upload.wikimedia.org/wikipedia/commons/7/75/Django_logo.svg",
    },
    {
      name: "Laravel",
      img: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Laravel.svg",
    },
    {
      name: "Figma",
      img: "https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg",
    },
    {
      name: "Adobe Photoshop",
      img: "https://upload.wikimedia.org/wikipedia/commons/a/af/Adobe_Photoshop_CC_icon.svg",
    },
    {
      name: "Adobe Illustrator",
      img: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Adobe_Illustrator_CC_icon.svg",
    },
    {
      name: "SEO",
      img: "https://upload.wikimedia.org/wikipedia/commons/3/3f/SEO-icon.svg",
    },
    {
      name: "Google Ads",
      img: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Google_Ads_logo.svg",
    },
    {
      name: "Facebook Ads",
      img: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg",
    },
  ];

  // Duplicate array to make a seamless loop
  const loopTechs = [...techs, ...techs];

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollPos = 0;
    const speed = 0.5; // Adjust for slower/faster scroll

    const scrollLoop = () => {
      scrollPos += speed;
      if (scrollPos >= scrollContainer.scrollWidth / 2) {
        scrollPos = 0; // reset to start seamlessly
      }
      scrollContainer.scrollLeft = scrollPos;
      requestAnimationFrame(scrollLoop);
    };

    requestAnimationFrame(scrollLoop);
  }, []);

  return (
    <div className="bg-white py-10">
      <h4 className="text-center text-lg text-gray-600 uppercase">
        Specialized
      </h4>
      <h2 className="text-center text-2xl font-bold mb-6 text-black">
        Technologies
      </h2>

      <div
        ref={scrollRef}
        className="flex overflow-x-hidden whitespace-nowrap px-4 max-w-5xl mx-auto"
      >
        {loopTechs.map((tech, index) => (
          <div
            key={index}
            className="flex flex-col items-center flex-shrink-0 w-28 mr-10"
          >
            <img
              src={tech.img}
              alt={tech.name}
              className="h-12 object-contain"
            />
            <span className="mt-2 text-sm text-black">{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Technologies;
