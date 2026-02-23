"use client";
import React from "react";
import { workExperience } from "@/data";
import { Button } from "./ui/MovingBorders";

const Experience = () => {
  return (
    <div className="py-12 md:py-20 lg:py-24 px-4" id="experience">
      <h1 className="heading text-2xl md:text-3xl lg:text-4xl text-center text-white">
        My <span className="text-blue-400"> Work Experience.</span>
      </h1>
      <div className="w-full mt-8 md:mt-12 grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8 lg:gap-10">
        {workExperience.map((card) => (
          <Button
            key={card.id}
            duration={Math.floor(Math.random() * 10000) + 10000}
            borderRadius="1.75rem"
            className="flex-1 text-white border-neutral-200 dark:border-slate-800"
          >
            <div className="flex flex-col sm:flex-row lg:flex-row items-center p-4 md:p-5 lg:p-6 gap-3 md:gap-4">
              <img
                src={card.thumbnail}
                alt={card.thumbnail}
                className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-32 lg:h-32 object-contain"
              />
              <div className="flex-1 text-center sm:text-left lg:text-left xl:text-left">
                <h1 className="text-center sm:text-left lg:text-left xl:text-left text-lg md:text-xl lg:text-2xl font-bold">
                  {card.title}
                </h1>
                <p className="text-center sm:text-left lg:text-left xl:text-left text-white-100 mt-2 md:mt-3 font-semibold text-sm md:text-base">
                  {card.desc}
                </p>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default Experience;
