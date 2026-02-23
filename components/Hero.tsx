import React from "react";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";
import MagicButton from "./ui/MagicButton";
import { FaLocationArrow } from "react-icons/fa";

const Hero = () => {
  return (
    <div className="py-12 md:py-20 lg:py-24 relative">
      {/* Background Spotlights */}
      <div>
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="white"
        />
        <Spotlight
          className="-top-10 -left-full h-[80vh] w-[50vw]"
          fill="purple"
        />
        <Spotlight
          className="top-28 left-80 h-[80vh] w-[50vw]"
          fill="blue"
        />
      </div>

      {/* Grid Background */}
      <div className="h-screen w-full dark:bg-black-100 bg-black-100 dark:bg-grid-white/[0.03] bg-grid-black/[0.2] flex items-center justify-center absolute top-0 left-0">
        <div className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black-100 bg-black-100 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      </div>

      {/* Hero Content */}
      <div className="flex justify-center relative z-10">
        <div className="max-w-[95vw] md:max-w-2xl lg:max-w-4xl xl:max-w-5xl flex flex-col items-center justify-center px-4">

          {/* Sub heading */}
          <h2 className="uppercase tracking-widest text-xs md:text-sm text-center font-bold text-white-100 max-w-full">
            Welcome to my devfolio
          </h2>

          {/* Main Heading */}
          <TextGenerateEffect
            className="text-center text-2xl md:text-4xl lg:text-5xl xl:text-6xl px-2"
            words=" I'm Neel Patel Building AI Agents, ML Models & MERN Stack web applications."
          />

          {/* Short Description */}
          <p className="text-center text-white-100 md:tracking-wider mb-4 md:mb-6 text-sm md:text-base lg:text-lg xl:text-xl px-4 max-w-3xl">
            Specializing in web devlopment, also we work on Aegentic AI.
          </p>

          {/* Button */}
          <a
            title="Show my work"
            href="#projects"
          >
            <MagicButton
              title="View My Work"
              icon={<FaLocationArrow />}
              position="right"
            />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
