"use client";

import React, { useEffect, useState } from "react";

const LottieAnimation = ({ options, height, width }: { 
  options: any; 
  height: number; 
  width: number; 
}) => {
  const [Lottie, setLottie] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("react-lottie").then((module) => {
        setLottie(() => module.default);
      });
    }
  }, []);

  if (!Lottie) {
    return null;
  }

  return <Lottie options={options} height={height} width={width} />;
};

export default LottieAnimation;
