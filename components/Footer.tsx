"use client";
import { FaLocationArrow, FaPhone, FaEnvelope } from "react-icons/fa6";

import { socialMedia } from "@/data";
import MagicButton from "./ui/MagicButton";

const Footer = () => {
  return (
    <footer className="w-full pt-12 md:pt-20 lg:pt-24 px-4" id="contact">
      <div className="flex flex-col items-center max-w-4xl mx-auto">
        <h1 className="heading text-2xl md:text-3xl lg:text-4xl text-center lg:max-w-[45vw] text-white">
          Ready to take <span className="text-blue-400">your</span> digital
          presence to the <span className="text-blue-400">next level?</span>
        </h1>
        <p className="text-white-200 md:mt-8 mt-6 mb-4 md:mb-6 text-center text-sm md:text-base lg:text-lg px-4">
          Reach out to me today and let&apos;s discuss how I can help you
          achieve your goals.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center my-6">
          <div className="flex items-center gap-2 text-blue-400 text-sm md:text-base">
            <FaPhone className="text-sm md:text-base" />
            <a href="tel:+91 878 014 5164076" className="text-blue-400 hover:underline">
              +91 878 014 5164076
            </a>
          </div>
          <div className="flex items-center gap-2 text-blue-400 text-sm md:text-base">
            <FaEnvelope className="text-sm md:text-base" />
            <a
              href="mailto:liontouchwebpark@gmail.com"
              className="text-blue-400 hover:underline"
            >
            neel92645@gmail.com
            </a>
          </div>
        </div>
        <a href="mailto:neel92645@gmail.com" aria-label="Let's get in touch via email">
          <MagicButton
            title="Let's get in touch"
            icon={<FaLocationArrow />}
            position="right"
          />
        </a>
      </div>
      <div className="flex mt-12 md:mt-16 flex-col md:flex-row justify-between items-center px-4 max-w-6xl mx-auto">
        <p className="text-xs md:text-sm lg:text-base md:font-normal font-light text-white-400 text-center md:text-left text-white">
          Copyright {new Date().getFullYear()} Neel Patel. All rights reserved.
        </p>

        <div className="flex items-center gap-3 md:gap-4 lg:gap-6 mt-4 md:mt-0">
          {socialMedia.map((info) => (
            <a
              key={info.id}
              href={info.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow on ${info.id}`}
              className="w-10 h-10 flex justify-center items-center backdrop-filter backdrop-blur-lg saturate-180 bg-opacity-75 bg-black-200 rounded-lg border border-black-300 hover:bg-blue-400/20 transition-all duration-300 hover:scale-110"
            >
              <img src={info.img} alt="icons" width={20} height={20} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
