import React from "react";
import HighLightedText from "./HighLightedText";

function HeroSection() {
  return (
    <div className=" bg-[#642e2e] pb-40  ">
      <div className="max-w-4xl capitalize  text-white py-16 px-30 ">
        <div className="text-5xl font-medium mb-8">
          Your Gateway to{" "}
          <HighLightedText>Breakthrough</HighLightedText>{" "}
          Moments.{" "}
        </div>
        <p>
          From bold ideas to real impart - we're with you at every step of the
          startup journey.
        </p>
      </div>
    </div>
  );
}

export default HeroSection;
